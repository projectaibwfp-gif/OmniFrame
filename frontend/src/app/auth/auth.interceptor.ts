import { HttpErrorResponse, HttpStatusCode, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { from, switchMap, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { SKIP_AUTH_INTERCEPTOR } from './auth-http-context';
import { AuthService } from './auth.service';

const LOGIN_PATH = '/login';

function shouldSkipRequest(url: string): boolean {
  return url.includes('/auth/refresh') || url.includes('/auth/google');
}

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (request.context.get(SKIP_AUTH_INTERCEPTOR) || shouldSkipRequest(request.url)) {
    return next(request);
  }

  return next(request).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== HttpStatusCode.Unauthorized) {
        return throwError(() => error);
      }

      const wasSignedIn = authService.isAuthenticated();

      return from(authService.refreshSession()).pipe(
        switchMap((result) => {
          if (result === 'restored') {
            return next(request);
          }

          if (result === 'expired' && wasSignedIn) {
            void router.navigateByUrl(LOGIN_PATH);
          }
          return throwError(() => error);
        }),
      );
    }),
  );
};
