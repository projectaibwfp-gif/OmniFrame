import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { LocalizationService } from '../services/localization.service';
import { buildLoginLabels } from './login.labels';
import { APP_DISPLAY_NAME } from '@shared/runtime-config';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  protected readonly appDisplayName = APP_DISPLAY_NAME;
  protected readonly authService = inject(AuthService);
  protected readonly buttonFailed = signal(false);
  protected readonly labels = computed(() =>
    buildLoginLabels(this.localizationService.currentLocale() === 'pl'),
  );

  private readonly localizationService = inject(LocalizationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly googleButton = viewChild.required<ElementRef<HTMLElement>>('googleButton');

  constructor() {
    effect(() => {
      if (this.authService.isAuthenticated()) {
        void this.router.navigateByUrl('/');
      }
    });

    afterNextRender(() => {
      void this.initializeGoogleLogin();
    });
  }

  protected async renderGoogleButton(): Promise<void> {
    this.buttonFailed.set(false);
    try {
      await this.authService.renderGoogleButton(this.googleButton().nativeElement);
    } catch (error) {
      console.error('Could not render Google login button', error);
      this.authService.markLoginUnavailable();
      this.buttonFailed.set(true);
    }
  }

  private async initializeGoogleLogin(): Promise<void> {
    await this.captureReferralIfPresent();
    await this.renderGoogleButton();
  }

  private async captureReferralIfPresent(): Promise<void> {
    const referralCode = this.route.snapshot.queryParamMap.get('ref');
    if (!referralCode) {
      return;
    }

    try {
      await this.authService.captureReferral(referralCode);
    } catch (error) {
      console.warn('Could not capture referral code', error);
    }
  }
}
