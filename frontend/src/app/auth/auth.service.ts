import { HttpStatusCode } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import type {
  AuthCurrentUserResponseDto,
  AuthGoogleResponseDto,
  AuthGoogleUserDto,
  AuthStateDto,
  ReferralCaptureResponseDto,
} from '@shared/api-contract';
import { DEFAULT_GOOGLE_CLIENT_ID } from '@shared/runtime-config';
import { ApiClient } from '../core/api/api-client';
import { isHttpErrorStatus } from '../core/http-error';
import { withSkippedAuthInterceptor } from './auth-http-context';
import { type AuthRole, type AuthUser } from './auth-session';
import { mapAuthUser } from './auth-user.mapper';

const ADMIN_ROLE: AuthRole = 'admin';
const CURRENT_USER_PATH = '/auth/me';
const LOGIN_STATE_PATH = '/auth/state';
const GOOGLE_LOGIN_PATH = '/auth/google';
const REFRESH_SESSION_PATH = '/auth/refresh';
const LOGOUT_PATH = '/auth/logout';
const REFERRAL_CAPTURE_PATH = '/referrals/capture';

const GOOGLE_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
const GOOGLE_SCRIPT_TIMEOUT_MS = 10_000;
const SESSION_REQUEST_TIMEOUT_MS = 10_000;
const SESSION_HINT_KEY = 'omniframe.signedIn';

const LOGIN_UNAVAILABLE_MESSAGE =
  'Logowanie Google jest obecnie niedostępne. Sprawdź, czy nie blokuje go wtyczka, i spróbuj ponownie.';
const LOGIN_CANCELLED_MESSAGE = 'Logowanie Google zostało anulowane.';
const LOGIN_FAILED_MESSAGE = 'Nie udało się zalogować przez Google. Spróbuj ponownie.';
const COOKIES_BLOCKED_MESSAGE =
  'Google potwierdził logowanie, ale przeglądarka nie zapisała sesji. Zezwól tej stronie na pliki cookie i spróbuj ponownie.';

/** `unavailable` means the server could not answer, so the session may still be valid. */
export type SessionRefreshResult = 'restored' | 'expired' | 'unavailable';

type GoogleCredentialResponse = {
  credential?: string;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
          }) => void;
          prompt: () => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme: 'outline' | 'filled_blue' | 'filled_black';
              size: 'large' | 'medium' | 'small';
              text: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
              shape: 'rectangular' | 'pill' | 'circle' | 'square';
              width?: number;
            },
          ) => void;
          disableAutoSelect: () => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = (
  import.meta.env['VITE_GOOGLE_CLIENT_ID'] || DEFAULT_GOOGLE_CLIENT_ID
).trim();

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<AuthUser | null>(null);
  readonly loginError = signal<string | null>(null);
  readonly signingIn = signal(false);
  readonly signingOut = signal(false);
  readonly logoutFailed = signal(false);

  private readonly apiClient = inject(ApiClient);
  private initializePromise: Promise<void> | null = null;
  private refreshPromise: Promise<SessionRefreshResult> | null = null;

  /**
   * Runs before the first render. The session cookies are HttpOnly, so a local
   * hint tells guests and crawlers apart without waiting for two 401 responses.
   */
  async restoreSession(): Promise<void> {
    if (!localStorage.getItem(SESSION_HINT_KEY)) {
      return;
    }

    try {
      this.setUserFromApi(await this.fetchCurrentUser());
    } catch (error) {
      if (isHttpErrorStatus(error, HttpStatusCode.Unauthorized)) {
        await this.refreshSession();
        return;
      }
      console.warn('Could not restore auth session', error);
    }
  }

  isAuthenticated(): boolean {
    return this.user() !== null;
  }

  isAdmin(): boolean {
    return this.user()?.role === ADMIN_ROLE;
  }

  setUserFromApi(user: AuthGoogleUserDto): void {
    this.user.set(mapAuthUser(user));
    localStorage.setItem(SESSION_HINT_KEY, 'true');
  }

  async renderGoogleButton(container: HTMLElement): Promise<void> {
    this.loginError.set(null);
    await this.initializeGoogleAuth();
    if (!window.google) {
      throw new Error('Google Identity Services are unavailable.');
    }

    container.innerHTML = '';
    window.google.accounts.id.renderButton(container, {
      theme: 'outline',
      size: 'large',
      text: 'signin_with',
      shape: 'rectangular',
      width: 300,
    });
    // One Tap is only a shortcut: the browser may refuse to show it while the
    // button above works, so its outcome is not reported as a login error.
    window.google.accounts.id.prompt();
  }

  async captureReferral(referralCode: string): Promise<void> {
    await firstValueFrom(
      this.apiClient.post<ReferralCaptureResponseDto>(
        REFERRAL_CAPTURE_PATH,
        {
          referralCode,
        },
        {
          context: withSkippedAuthInterceptor(),
        },
      ),
    );
  }

  /**
   * Waits for the server, because only it can clear the HttpOnly session
   * cookies. Leaving earlier lets the login page restore the old session.
   */
  async logout(): Promise<boolean> {
    if (this.signingOut()) {
      return false;
    }

    this.signingOut.set(true);
    this.logoutFailed.set(false);
    try {
      await this.refreshPromise;
      await firstValueFrom(
        this.apiClient
          .post(LOGOUT_PATH, {}, { context: withSkippedAuthInterceptor() })
          .pipe(timeout(SESSION_REQUEST_TIMEOUT_MS)),
      );
      this.clearSession();
      return true;
    } catch (error) {
      console.error('Could not log out', error);
      this.logoutFailed.set(true);
      return false;
    } finally {
      this.signingOut.set(false);
    }
  }

  markLoginUnavailable(): void {
    this.loginError.set(LOGIN_UNAVAILABLE_MESSAGE);
  }

  async refreshSession(): Promise<SessionRefreshResult> {
    this.refreshPromise ??= this.refreshSessionInternal();
    return this.refreshPromise;
  }

  private async initializeGoogleAuth(): Promise<void> {
    this.initializePromise ??= this.initializeGoogleClient();
    try {
      await this.initializePromise;
    } catch (error) {
      this.initializePromise = null;
      throw error;
    }
  }

  private async initializeGoogleClient(): Promise<void> {
    if (!GOOGLE_CLIENT_ID) {
      throw new Error('VITE_GOOGLE_CLIENT_ID is not configured.');
    }

    await this.loadGoogleScript();
    if (!window.google) {
      throw new Error('Failed to load Google Identity Services.');
    }

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response: GoogleCredentialResponse): void => {
        void this.loginWithGoogleCredential(response);
      },
    });
  }

  private async fetchLoginState(): Promise<string> {
    const response = await firstValueFrom(
      this.apiClient.get<AuthStateDto>(LOGIN_STATE_PATH, {
        context: withSkippedAuthInterceptor(),
      }),
    );
    return response.state;
  }

  private loadGoogleScript(): Promise<void> {
    if (window.google) {
      return Promise.resolve();
    }

    return new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      const fail = (): void => {
        window.clearTimeout(timeoutId);
        script.remove();
        reject(new Error('Cannot load Google script.'));
      };
      const timeoutId = window.setTimeout(fail, GOOGLE_SCRIPT_TIMEOUT_MS);

      script.src = GOOGLE_SCRIPT_URL;
      script.async = true;
      script.onload = (): void => {
        window.clearTimeout(timeoutId);
        resolve();
      };
      script.onerror = fail;
      document.head.appendChild(script);
    });
  }

  private async loginWithGoogleCredential(response: GoogleCredentialResponse): Promise<void> {
    if (!response.credential) {
      this.loginError.set(LOGIN_CANCELLED_MESSAGE);
      return;
    }
    if (this.signingIn()) {
      return;
    }

    this.signingIn.set(true);
    this.loginError.set(null);
    try {
      await this.exchangeGoogleCredential(response.credential);
      await this.openSession();
    } catch (error) {
      this.loginError.set(LOGIN_FAILED_MESSAGE);
      console.error('Could not authenticate with Google', error);
    } finally {
      this.signingIn.set(false);
    }
  }

  /**
   * The login state is fetched right before use: it expires after 10 minutes and
   * another tab or a failed attempt invalidates it.
   */
  private async exchangeGoogleCredential(credential: string): Promise<void> {
    const state = await this.fetchLoginState();
    await firstValueFrom(
      this.apiClient.post<AuthGoogleResponseDto>(GOOGLE_LOGIN_PATH, { credential, state }),
    );
  }

  /** Reads the user back with the new cookies, which also proves they were stored. */
  private async openSession(): Promise<void> {
    try {
      this.setUserFromApi(await this.fetchCurrentUser());
    } catch (error) {
      if (!isHttpErrorStatus(error, HttpStatusCode.Unauthorized)) {
        throw error;
      }
      this.loginError.set(COOKIES_BLOCKED_MESSAGE);
    }
  }

  private async fetchCurrentUser(): Promise<AuthGoogleUserDto> {
    const response = await firstValueFrom(
      this.apiClient
        .get<AuthCurrentUserResponseDto>(CURRENT_USER_PATH, {
          context: withSkippedAuthInterceptor(),
        })
        .pipe(timeout(SESSION_REQUEST_TIMEOUT_MS)),
    );
    return response.user;
  }

  private async refreshSessionInternal(): Promise<SessionRefreshResult> {
    try {
      await firstValueFrom(
        this.apiClient
          .post(REFRESH_SESSION_PATH, {}, { context: withSkippedAuthInterceptor() })
          .pipe(timeout(SESSION_REQUEST_TIMEOUT_MS)),
      );
      this.setUserFromApi(await this.fetchCurrentUser());
      return 'restored';
    } catch (error) {
      if (!isHttpErrorStatus(error, HttpStatusCode.Unauthorized)) {
        console.warn('Could not refresh auth session', error);
        return 'unavailable';
      }
      this.clearSession();
      return 'expired';
    } finally {
      this.refreshPromise = null;
    }
  }

  private clearSession(): void {
    this.user.set(null);
    localStorage.removeItem(SESSION_HINT_KEY);
    window.google?.accounts.id.disableAutoSelect();
  }
}
