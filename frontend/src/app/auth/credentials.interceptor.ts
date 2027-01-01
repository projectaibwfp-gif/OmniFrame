import type { HttpInterceptorFn } from '@angular/common/http';

// Same-origin requests send cookies anyway; this keeps sessions working when
// VITE_API_BASE_URL points to another origin. It runs before the auth
// interceptor so credentialed cookies are attached to all requests, including
// /auth/state, /auth/google and /auth/refresh which skip the 401-retry logic.
export const credentialsInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.withCredentials) {
    return next(request);
  }

  return next(request.clone({ withCredentials: true }));
};
