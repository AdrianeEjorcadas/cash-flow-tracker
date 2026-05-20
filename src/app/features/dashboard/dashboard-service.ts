import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ReturnResponsePayload } from '../../shared/models/return-response-payload';
import { DashboardInitialDataPayload } from './dashboard-initial-data-payload';
import { catchError, Observable, throwError } from 'rxjs';
import { GetInitialDataPayload } from './get-initial-data-payload';
import { MonthlyBreakdownPayload } from './monthly-breakdown-payload';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/dashboard`;

  initialData$(dto: GetInitialDataPayload) : Observable<ReturnResponsePayload<DashboardInitialDataPayload[]>>{
    let params = new HttpParams();

    Object.entries(dto).forEach(([key, value]) => {
      params = params.set(key, value as string);
    });

    return this.http.get<ReturnResponsePayload<DashboardInitialDataPayload[]>>(`${this.url}/dashboard-initial-data?${params}`)
    .pipe(
      catchError(err => throwError(() => err))
    );
  } 

  monthlyBreakdown$(userId: string): Observable<ReturnResponsePayload<MonthlyBreakdownPayload[]>>{
    return this.http.get<ReturnResponsePayload<MonthlyBreakdownPayload[]>>(`${this.url}/dashboard-monthly-breakdown?userId=${userId}`)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }
}
