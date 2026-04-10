import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../category-service';
import { CategoriesParameters } from '../../../shared/models/search-parameters';
import { GetCategoryPayload } from '../../../shared/models/categories/get-category-payload';
import { Metadata } from '../../../shared/models/metadata';
import {FormsModule} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';
import {MatPaginatorModule, MatPaginator, PageEvent} from '@angular/material/paginator';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-category',
  imports: [FormsModule, CommonModule, MatPaginatorModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit{

  private categoryService = inject(CategoryService);
  private toastrService = inject(ToastrService);
  
  // category items
  category : GetCategoryPayload[] = [];

  // table variables
  isLoading = signal(true);

  //paginator
  paginatorMetadata : Metadata | null = null;

   // search params
  searchParams : CategoriesParameters = {
    pageNumber: 1,
    pageSize: 10,
    searchTerm: '',
    isArchived: false,
    isDeleted: false
  };

   @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.getCategories$();
  }
    onPageChange(event: PageEvent) {
    this.searchParams.pageNumber = event.pageIndex + 1;
    this.searchParams.pageSize = event.pageSize; 
    this.getCategories$();
  }

  getCategories$(){
    this.isLoading.set(false);
    this.categoryService.getCategories$(this.searchParams)
    .pipe(
      finalize( () => this.isLoading.set(true))
    )
    .subscribe({
      next: (res) => {
        if (res.statusCode == 200){
          this.category = res.data.categories;
          this.paginatorMetadata = res.data.metadata;
        }
      },
      error: (err) => {
        this.toastrService.error(err.message);
      }
    });
  }

}
