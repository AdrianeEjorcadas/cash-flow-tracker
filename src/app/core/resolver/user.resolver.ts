// user.resolver.ts
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service';
import { map } from 'rxjs';

export const userResolver: ResolveFn<string> = () => {
  const authService = inject(AuthService);
  // return authService.user?.userName ?? 'Guest';

  return authService.loadUser().pipe(
    map(res => res.data.userName ?? 'Guess')
  );
};
