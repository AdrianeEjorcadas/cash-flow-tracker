import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { catchError, tap, throwError } from 'rxjs';

export const globalErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const messageService = inject(MessageService);
  
  return next(req).pipe(
    tap({
      error: (error: HttpErrorResponse) => {
        messageService.add({
          'severity' : 'error',
          'summary' : 'Error',
          'detail' : error.message,
          'life' : 3000,
        });
      }
    })
  );
};
