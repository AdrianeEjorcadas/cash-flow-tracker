import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../category-service';
import { CategoriesParameters } from '../../../shared/models/search-parameters';
import { GetCategoryPayload } from '../../../shared/models/categories/get-category-payload';
import { Metadata } from '../../../shared/models/metadata';
import {FormsModule} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { every, finalize } from 'rxjs';
import { CommonModule } from '@angular/common';
import {MatPaginatorModule, MatPaginator, PageEvent} from '@angular/material/paginator';
import { ViewChild } from '@angular/core';

import {ButtonModule} from 'primeng/button';
import { PrimeIcons } from 'primeng/api';
import { PaginatorModule } from 'primeng/paginator';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AddCategory } from '../add-category/add-category/add-category';
import { MessageService, MenuItem, ConfirmationService  } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { AddCategoryDto } from '../../../shared/models/categories/add-category-payload';
import { DeleteCategoryDTO } from '../../../shared/models/categories/delete-category-dto';
import { UpdateCategory } from '../update-category/update-category';
import { AuthService } from '../../../shared/services/auth-service';
import { userDetails } from '../../../shared/models/auth/user-details-payload';

@Component({
  selector: 'app-category',
  imports: [FormsModule, CommonModule, MatPaginatorModule, ButtonModule, PaginatorModule, ButtonModule, MenuModule, ],
  templateUrl: './category.html',
  providers: [DialogService,  ],
  styleUrl: './category.css',
})
export class Category implements OnInit{

  private categoryService = inject(CategoryService);
  private toastrService = inject(ToastrService);
  private dialogService = inject(DialogService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  private authService = inject(AuthService);


  ref: DynamicDialogRef<any> | null = null;

  // category items
  category : GetCategoryPayload[] = [];
  //menu items
  menuItems : MenuItem[] | undefined;

  userDetails: userDetails | undefined;

  userId: string | undefined; // need to change when auth service has been created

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
    isDeleted: false,
    userId: "",
  };

   @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadUserDetails();
  }

  getMenuItems(category: GetCategoryPayload){
    return [
      { 
        label: 'Edit', 
        icon: 'pi pi-fw pi-pencil', 
        styleClass: 'text-blue-500',
        command: () => this.editCategory(category)
      },
      {
        label: 'Delete', 
        icon: 'pi pi-fw pi-trash', 
        styleClass: 'text-red-500',
        command: () => this.deleteCategory(category)
      }
    ]
  }


  onPageChange(event: any) {
    this.searchParams.pageNumber = (event.page ?? 0) + 1;
    this.searchParams.pageSize = event.rows ?? 10;

    this.getCategories$();
  }

  loadUserDetails(){
    this.authService.loadUser().subscribe({
      next: (res) => {
        this.userDetails = res.data;
        
        this.searchParams = {
          ...this.searchParams,
          userId: this.authService.user?.userId ?? "",
        }
        this.getCategories$();
      }      
    });
  }

  getCategories$(){
    this.isLoading.set(false);
    this.categoryService.getCategories$(this.searchParams)
    .pipe(
      finalize( () => 
        setTimeout(() => {
          this.isLoading.set(true);
        }, 0) )
    )
    .subscribe({
      next: (res) => {
        if (res.statusCode == 200){
          this.category = res.data.categories;
          this.paginatorMetadata = res.data.metadata;
          // console.log(JSON.stringify(this.category))
        } else if (res.statusCode == 404){
          this.messageService.add({
            severity: 'info',
            summary: 'No Category Found',
            detail: res.message,
            life: 3000
          })
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: res.message,
            life: 3000
          });
        }
      },
      error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error fetching data. Please contact support.',
            life: 3000
          });
      }
    });
  }

  getRowNumber(index: number): number {
    if (!this.paginator) return index + 1;
      return index + 1 + (this.paginator.pageIndex * this.paginator.pageSize);
  }

  search(){
    this.getCategories$();
  }

  refresh(){
    this.searchParams.searchTerm = "";
    this.getCategories$();
  }

  openDialog(){
    this.ref = this.dialogService.open(AddCategory,{
      header: 'Add Category',
      width: '400px',
      height: '270px',
      modal: true,
      data: {
        userId: this.userDetails?.userId
      }
      });

      this.ref?.onClose.subscribe((isSuccess: boolean) => {
        if(isSuccess){ 
          this.getCategories$();
        } 
      });
  }

  editCategory(category: GetCategoryPayload){
    this.ref = this.dialogService.open(UpdateCategory,{
      header: 'Update Category',
      width: '400px',
      height: '270px',
      modal: true,
      closable: true,
      data: category
    });
    
    this.ref?.onClose.subscribe((isSuccess: boolean) => {
      if(isSuccess){ 
        this.getCategories$();
      } 
    });
  }

  deleteCategory(category: GetCategoryPayload){
    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${category.categoryName}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        var dto : DeleteCategoryDTO = {
          categoryId: category.categoryId,
          userId: this.userDetails?.userId ?? ""
        };
        this.categoryService.deleteCategory(dto).subscribe({
          next: (res) => {
            if (res.statusCode == 200){
              this.getCategories$();
              this.messageService.add(
                {
                  severity: 'success',
                  summary: 'Deleted',
                  detail: `${category.categoryName} removed`
                }
              );
            } else{
              this.messageService.add(
                {
                  severity: 'error',
                  summary: 'Operation Error',
                  detail: `${res.message}`
                }
              );
            }
          }
        });
      }
      
    });
  }

}
