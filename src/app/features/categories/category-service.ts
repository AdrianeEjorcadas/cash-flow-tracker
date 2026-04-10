import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { ReturnResponsePayload } from '../../shared/models/return-response-payload';
import { CategoryPagedPayload} from '../../shared/models/categories/get-category-paged-payload';
import { CategoriesParameters } from '../../shared/models/search-parameters';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/category`;

  getCategories$(parameters: CategoriesParameters): Observable<ReturnResponsePayload<CategoryPagedPayload>> {
 
    let params = new HttpParams();
    
    //convert obj to params[key-value pair]
    Object.entries(parameters).forEach(([key, value]) => {
      params = params.set(key, value as any);
    });

    return this.http.get<ReturnResponsePayload<CategoryPagedPayload>>(`${this.url}/get-categories?${params}`)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }


}
