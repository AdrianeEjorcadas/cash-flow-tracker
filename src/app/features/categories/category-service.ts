import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, map, Observable, throwError } from 'rxjs';
import { ReturnResponsePayload } from '../../shared/models/return-response-payload';
import { CategoryPagedPayload} from '../../shared/models/categories/get-category-paged-payload';
import { CategoriesParameters } from '../../shared/models/search-parameters';
import { GetCategoryPayload } from '../../shared/models/categories/get-category-payload';
import { AddCategoryDto } from '../../shared/models/categories/add-category-payload';
import { DeleteCategoryDTO } from '../../shared/models/categories/delete-category-dto';
import { UpdateCategoryPayload } from '../../shared/models/categories/update-category-payload';
import { CategoryOptionsPayload } from './category-options-payload';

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

  postCategory(category: AddCategoryDto) : Observable<ReturnResponsePayload<object>>{
    return this.http.post<ReturnResponsePayload<object>>(`${this.url}/category`, category)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }

  deleteCategory(dto: DeleteCategoryDTO) : Observable<ReturnResponsePayload<object>>{
    let params = new HttpParams();
    
 // Convert object to params [key-value pair]
    Object.entries(dto).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        params = params.set(key, String(value)); //  ✅ensure string
      }
    });


    return this.http.delete<ReturnResponsePayload<object>>(`${this.url}/category?${params}`)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }

  updateCategory(dto: UpdateCategoryPayload): Observable<ReturnResponsePayload<object>>{
    return this.http.patch<ReturnResponsePayload<object>>(`${this.url}/category`, dto)
    .pipe(
      catchError(err => throwError(()=> err))
    );
  }
  
  getCategoriesByUser$(userId: string): Observable<ReturnResponsePayload<GetCategoryPayload[]>>{
    return this.http.get<ReturnResponsePayload<GetCategoryPayload[]>>(`${this.url}/categories?userId=${userId}`)
    .pipe(
      catchError(err => throwError(() => err))
    );
  }

   // Mapped version — only returns what autocomplete needs
  getCategoryOptions$(userId: string): Observable<CategoryOptionsPayload[]> {
    return this.getCategoriesByUser$(userId).pipe(
      map(response => response.data.map(c => ({
        categoryId: c.categoryId,
        categoryName: c.categoryName
      })))
    );
  }

}
