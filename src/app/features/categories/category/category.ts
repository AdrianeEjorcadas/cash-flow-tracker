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

import {ButtonModule} from 'primeng/button';
import { PrimeIcons } from 'primeng/api';
import { PaginatorModule } from 'primeng/paginator';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AddCategory } from '../add-category/add-category/add-category';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-category',
  imports: [FormsModule, CommonModule, MatPaginatorModule, ButtonModule, PaginatorModule,ButtonModule ],
  templateUrl: './category.html',
  providers: [DialogService],
  styleUrl: './category.css',
})
export class Category implements OnInit{

  private categoryService = inject(CategoryService);
  private toastrService = inject(ToastrService);
  private dialogService = inject(DialogService);
  private messageService = inject(MessageService);


   ref: DynamicDialogRef<any> | null = null;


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


  // onPageChange(event: PageEvent) {
  //   this.searchParams.pageNumber = event.pageIndex + 1;
  //   this.searchParams.pageSize = event.pageSize; 
  //   this.getCategories$();
  // }

  onPageChange(event: any) {
    this.searchParams.pageNumber = (event.page ?? 0) + 1;
    this.searchParams.pageSize = event.rows ?? 10;

    this.getCategories$();
  }

  getCategories$(){
    this.isLoading.set(false);
    this.categoryService.getCategories$(this.searchParams)
    .pipe(
      finalize( () => 
        setTimeout(() => {
          this.isLoading.set(true);
        }, 200) )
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

  getRowNumber(index: number): number {
    if (!this.paginator) return index + 1;
      return index + 1 + (this.paginator.pageIndex * this.paginator.pageSize);
  }

  openDialog(){
    this.ref = this.dialogService.open(AddCategory,{
      header: 'Add Category',
      width: '400px',
      height: '270px',
      modal: true,
      });

      this.ref?.onClose.subscribe((isSuccess: boolean)=> {
        if(isSuccess){ 
          this.getCategories$();
        } 
      });
  }

}
