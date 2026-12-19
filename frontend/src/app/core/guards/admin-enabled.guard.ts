import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { environment } from '../../../environments/environment';

export const adminEnabledGuard: CanActivateFn = () => {
  if (environment.adminEnabled) {
    return true;
  }
  return inject(Router).createUrlTree(['/']);
};
