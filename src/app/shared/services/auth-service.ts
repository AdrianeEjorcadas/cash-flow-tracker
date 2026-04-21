import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { ReturnResponsePayload } from '../models/return-response-payload';
import { userDetails } from '../models/auth/user-details-payload';
import { LoginDto } from '../models/auth/login-dto';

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
