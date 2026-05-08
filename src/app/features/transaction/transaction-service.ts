import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { ReturnResponsePayload } from '../../shared/models/return-response-payload';
import { GetTransactionPayload } from './get-transaction-payload';
import { TransactionParameteres } from '../../shared/models/search-parameters';
import { GetPagedTransactionPayload } from './get-paged-transaction-payload';
import { GetCategoryPayload } from '../../shared/models/categories/get-category-payload';
import { CategoryPagedPayload } from '../../shared/models/categories/get-category-paged-payload';
import { AddTransactionPayload } from './add-transaction/add-transaction-payload';
import { DeleteTransactionPayload } from './delete-transaction-payload';
import { UpdateTransactionPayload } from './update-transaction/update-transaction-payload';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/transaction`;
  
  getTransactions$(parameters: TransactionParameteres) : Observable<ReturnResponsePayload<GetPagedTransactionPayload>>{
    
    let params = new HttpParams();
    
    //convert obj to params[key-value pair]
    Object.entries(parameters).forEach(([key, value]) => {
      params = params.set(key, value as any);
    });

    return this.http.get<ReturnResponsePayload<GetPagedTransactionPayload>>(`${this.url}/get-transactions?${params}`)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }

  postTransaction(dto: AddTransactionPayload): Observable<ReturnResponsePayload<string>>{
    return this.http.post<ReturnResponsePayload<string>>(`${this.url}/transaction`, dto)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }

  deleteTransaction(dto: DeleteTransactionPayload): Observable<ReturnResponsePayload<string>>{
    let params = new HttpParams();
    
    // Convert object to params [key-value pair]
    Object.entries(dto).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        params = params.set(key, String(value)); //  ✅ensure string
      }
    });

    return this.http.delete<ReturnResponsePayload<string>>(`${this.url}/delete-transaction?${params}`)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }

  patchTransaction(dto: UpdateTransactionPayload): Observable<ReturnResponsePayload<string>>{
    return this.http.patch<ReturnResponsePayload<string>>(`${this.url}/update-transaction`, dto)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }


  //Use in dashboard page
  getRecentTransactions$(userId: string): Observable<ReturnResponsePayload<GetTransactionPayload[]>>{
    return this.http.get<ReturnResponsePayload<GetTransactionPayload[]>>(`${this.url}/transactions?userId=${userId}`)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }

}
