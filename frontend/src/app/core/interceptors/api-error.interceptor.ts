import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiStatusService } from '../services/api-status.service';

/** Flags the API as unavailable on network failures and 5xx responses; clears the flag on success. */
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const status = inject(ApiStatusService);
  return next(req).pipe(
    tap({ next: event => { if ('status' in event) status.markAvailable(); } }),
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500)) {
        status.markUnavailable();
      }
      return throwError(() => error);
    })
  );
};
