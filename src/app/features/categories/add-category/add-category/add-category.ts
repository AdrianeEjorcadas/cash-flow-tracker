import { Component, inject, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import {InputTextModule} from 'primeng/inputtext';
import { IftaLabelModule } from 'primeng/iftalabel';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { MessageModule } from 'primeng/message';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { CategoryService } from '../../category-service';
import { GetCategoryPayload } from '../../../../shared/models/categories/get-category-payload';
import { AddCategoryDto } from '../../../../shared/models/categories/add-category-payload';

@Component({
  selector: 'app-add-category',
  imports: [IftaLabelModule, ReactiveFormsModule, MessageModule, CommonModule, FormsModule, SelectModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory implements OnInit {

  messageService = inject(MessageService);
  categoryService = inject(CategoryService);

  public categoryFormGroup! : FormGroup;
  formBuilder = inject(FormBuilder);
  formSubmitted = false;

  _categoryItems = [
    {label: 'Expense', value: 'Expense'},
    {label: 'Income', value: 'Income'},
    {label: 'Savings', value: 'Savings'},
    {label: 'Investment', value: 'Investment'}
  ];

  filteredCategories: any[] = [];


  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {}

  close() {
    this.ref.close();
  }

  ngOnInit(): void {
    this.initializeForm();
    console.log(this.config.data);
  }

  initializeForm(){
    this.categoryFormGroup = this.formBuilder.group({
      categoryName: ['', [Validators.required]],
      categoryType: ['', [Validators.required]],
      userId: [this.config.data.userId, [Validators.required]]
    })
  }

  onSubmit() {
    this.formSubmitted = true;

    if (this.categoryFormGroup.valid) {
      const dto: AddCategoryDto = {
        categoryName: this.categoryFormGroup.value.categoryName,
        categoryType: this.categoryFormGroup.value.categoryType,
        userId: this.categoryFormGroup.value.userId,
      };

      this.categoryService.postCategory(dto).subscribe({
        next: (res) => {
          if (res.statusCode === 200) {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Category added successfully',
              life: 3000,
            });
            this.categoryFormGroup.reset();   // ✅ reset only on success
            this.ref.close(true);
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: res.message,
              life: 3000,
            });
            this.ref.close(false);
          }
          this.formSubmitted = false;
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Something went wrong',
            life: 3000,
          });
          this.ref.close(false);
          this.formSubmitted = false;
        }
      });
    }
  }


  isInvalid(controlName: string) {
      const control = this.categoryFormGroup.get(controlName);
      return control?.invalid && (control.touched || this.formSubmitted);
  }

}
