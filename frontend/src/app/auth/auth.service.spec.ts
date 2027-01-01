import '@angular/compiler';
import { HttpStatusCode, provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  type TestRequest,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { provideRouter, Router } from '@angular/router';
import type { AuthCurrentUserDto } from '@shared/api-contract';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { ApiClient } from '../core/api/api-client';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './auth.service';

const SESSION_HINT_KEY = 'omniframe.signedIn';
const CREDENTIAL = 'google-credential';

const USER: AuthCurrentUserDto = {
  id: 1,
  googleId: 'google-id',
  emailVerified: true,
  locale: null,
  givenName: 'Test',
  familyName: 'User',
  name: 'Test User',
  email: 'test@example.com',
  picture: null,
  role: 'user',
  referralCode: 'REF',
  referredByCode: null,
  mainCharacter: null,
};

type CredentialCallback = (response: { credential?: string }) => void;

function flushPromises(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

let authService: AuthService;
let httpTesting: HttpTestingController;
let navigate: Mock;

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
});

beforeEach(() => {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClientTesting(),
      provideRouter([]),
    ],
  });
  authService = TestBed.inject(AuthService);
  httpTesting = TestBed.inject(HttpTestingController);
  navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true) as Mock;
});

afterEach(() => {
  httpTesting.verify();
  TestBed.resetTestingModule();
  delete window.google;
  vi.restoreAllMocks();
});

function expectCall(path: string): TestRequest {
  return httpTesting.expectOne((request) => request.url.endsWith(path));
}

async function flushUser(): Promise<void> {
  expectCall('/auth/me').flush({ data: { user: USER } });
  await flushPromises();
}

async function failWith(path: string, status: HttpStatusCode): Promise<void> {
  expectCall(path).flush(
    { error: { code: 'TEST', message: 'test' } },
    { status, statusText: 'Error' },
  );
  await flushPromises();
}

describe('AuthService logout', () => {
  beforeEach(() => authService.setUserFromApi(USER));

  it('keeps the user signed in until the server has cleared the cookies', async () => {
    const loggingOut = authService.logout();
    await flushPromises();

    expect(authService.isAuthenticated()).toBe(true);
    expect(authService.signingOut()).toBe(true);

    expectCall('/auth/logout').flush({ data: { success: true } });

    await expect(loggingOut).resolves.toBe(true);
    expect(authService.isAuthenticated()).toBe(false);
    expect(authService.signingOut()).toBe(false);
  });

  it('reports a failed logout instead of pretending it worked', async () => {
    const loggingOut = authService.logout();
    await flushPromises();
    await failWith('/auth/logout', HttpStatusCode.InternalServerError);

    await expect(loggingOut).resolves.toBe(false);
    expect(authService.isAuthenticated()).toBe(true);
    expect(authService.logoutFailed()).toBe(true);
  });

  it('ignores a second click while logging out', async () => {
    const loggingOut = authService.logout();

    await expect(authService.logout()).resolves.toBe(false);

    await flushPromises();
    expectCall('/auth/logout').flush({ data: { success: true } });
    await loggingOut;
  });
});

describe('AuthService restoreSession', () => {
  it('asks the server nothing when nobody signed in on this browser', async () => {
    await authService.restoreSession();

    expect(authService.isAuthenticated()).toBe(false);
  });

  it('refreshes an expired access token without leaving the page', async () => {
    localStorage.setItem(SESSION_HINT_KEY, 'true');
    const restoring = authService.restoreSession();
    await failWith('/auth/me', HttpStatusCode.Unauthorized);
    expectCall('/auth/refresh').flush({ data: { refreshed: true } });
    await flushPromises();
    await flushUser();
    await restoring;

    expect(authService.isAuthenticated()).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  });
});

describe('AuthService with an expired access token', () => {
  beforeEach(() => authService.setUserFromApi(USER));

  const requestData = (): Promise<unknown> =>
    new Promise((resolve) => {
      TestBed.inject(ApiClient).get('/users').subscribe({ next: resolve, error: resolve });
    });

  it('keeps the session when the server cannot answer the refresh', async () => {
    const request = requestData();
    await failWith('/users', HttpStatusCode.Unauthorized);
    await failWith('/auth/refresh', HttpStatusCode.ServiceUnavailable);
    await request;

    expect(authService.isAuthenticated()).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('opens the login page once when the session is really over', async () => {
    const request = requestData();
    await failWith('/users', HttpStatusCode.Unauthorized);
    await failWith('/auth/refresh', HttpStatusCode.Unauthorized);
    await request;

    expect(authService.isAuthenticated()).toBe(false);
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/login');
  });

  it('keeps the session when the repeated request fails for another reason', async () => {
    const request = requestData();
    await failWith('/users', HttpStatusCode.Unauthorized);
    expectCall('/auth/refresh').flush({ data: { refreshed: true } });
    await flushPromises();
    await flushUser();
    await failWith('/users', HttpStatusCode.NotFound);
    await request;

    expect(authService.isAuthenticated()).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  });
});

describe('AuthService Google login', () => {
  let sendCredential: CredentialCallback;
  const prompt = vi.fn();

  beforeEach(async () => {
    window.google = {
      accounts: {
        id: {
          initialize: (config): void => {
            sendCredential = config.callback;
          },
          prompt,
          renderButton: vi.fn(),
          disableAutoSelect: vi.fn(),
        },
      },
    };
    await authService.renderGoogleButton(document.createElement('div'));
  });

  const answerLogin = async (state: string): Promise<TestRequest> => {
    expectCall('/auth/state').flush({ data: { state } });
    await flushPromises();
    return expectCall('/auth/google');
  };

  it('does not show an error when only the One Tap shortcut is unavailable', () => {
    expect(prompt).toHaveBeenCalledWith();
    expect(authService.loginError()).toBeNull();
  });

  it('fetches a fresh login state for every attempt', async () => {
    sendCredential({ credential: CREDENTIAL });
    (await answerLogin('first')).flush(
      { error: { code: 'AUTH_INVALID_LOGIN_STATE', message: 'Invalid login state' } },
      { status: HttpStatusCode.Forbidden, statusText: 'Forbidden' },
    );
    await flushPromises();
    expect(authService.loginError()).not.toBeNull();

    sendCredential({ credential: CREDENTIAL });
    const secondLogin = await answerLogin('second');
    expect(secondLogin.request.body).toEqual({ credential: CREDENTIAL, state: 'second' });
    secondLogin.flush({ data: { user: USER } });
    await flushPromises();
    await flushUser();

    expect(authService.isAuthenticated()).toBe(true);
    expect(authService.loginError()).toBeNull();
  });

  it('explains blocked cookies instead of looping back to the login page', async () => {
    sendCredential({ credential: CREDENTIAL });
    (await answerLogin('state')).flush({ data: { user: USER } });
    await flushPromises();
    await failWith('/auth/me', HttpStatusCode.Unauthorized);

    expect(authService.isAuthenticated()).toBe(false);
    expect(authService.loginError()).toContain('cookie');
    expect(authService.signingIn()).toBe(false);
  });
});
