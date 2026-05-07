import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { ReturnResponsePayload } from '../models/return-response-payload';
import { userDetails } from '../models/auth/user-details-payload';
import { LoginDto } from '../models/auth/login-dto';
import { RegisterUserDto } from '../../features/auth/register/registerUserDto';
import { ConfirmEmailDto } from '../../features/auth/confirm-email/confirm-email-dto';
import { ForgotPasswordDto } from '../../features/auth/forgot-password/forgot-password-dto';
import { ResetPasswordDto } from '../../features/auth/reset-password/reset-password-dto';
import { ChangePasswordPayload } from '../../features/auth/change-password/change-password-payload';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/auth`;

  //user details
  private currentUser?: userDetails;

  login(dto: LoginDto):Observable<ReturnResponsePayload<string>> {
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/login`,dto)
    .pipe(
        catchError(err => throwError(()=> err))
    );
  }

  logout():Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/logout`, null)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }

  registerUser(dto: RegisterUserDto): Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/register`, dto)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }

  confirmEmail(dto: ConfirmEmailDto): Observable<ReturnResponsePayload<string>>{

    let params = new HttpParams();

    Object.entries(dto).forEach(([key, value]) => {
      params = params.set(key, value as string);
    });

    return this.http.get<ReturnResponsePayload<string>>(`${this.url}/confirm-email?${params}`)
    .pipe(
      catchError(err => throwError(() =>  err))
    );
  }

  forgotPassword(dto: ForgotPasswordDto): Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/forgot-password`,dto)
    .pipe(
      catchError( err => throwError(() => err))
    );
  }

  resetPassword(dto: ResetPasswordDto): Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/reset-password`,dto)
    .pipe(
      catchError( err => throwError (() => err))
    );
  }

  changePassword(dto: ChangePasswordPayload) : Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/change-password`, dto)
    .pipe(
      catchError( err => throwError (() => err))
    );
  }

  loadUser(): Observable<ReturnResponsePayload<userDetails>> {
    return this.http.get<ReturnResponsePayload<userDetails>>(`${this.url}/me`)
    .pipe(
      tap(user => this.currentUser = user.data),
      catchError(err => throwError(()=> err))
    );
  }

  get user(): userDetails | undefined{
    return this.currentUser;
  }

}
