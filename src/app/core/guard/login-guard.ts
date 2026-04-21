import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service';
import { catchError, map, of } from 'rxjs';

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.loadUser().pipe(
    map(res => {
      if (res.data) {
        router.navigate(['/home']);
        return false;
      }
      return true;
    }),
    catchError(() => of(true))
  );
};
