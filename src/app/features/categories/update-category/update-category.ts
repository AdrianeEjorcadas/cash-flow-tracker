import { Component, inject, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import {DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import { CategoryService } from '../category-service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CATEGORY_ITEMS } from '../../../shared/constants/category.constant';
import { UpdateCategoryPayload } from '../../../shared/models/categories/update-category-payload';
import { GetCategoryPayload } from '../../../shared/models/categories/get-category-payload';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-update-category',
  imports: [ReactiveFormsModule, MessageModule, SelectModule],
  templateUrl: './update-category.html',
  styleUrl: './update-category.css',
})
export class UpdateCategory implements OnInit {

  messageService = inject(MessageService);
  categoryService = inject(CategoryService);

  public updateFormGroup! : FormGroup;
  formBuilder = inject(FormBuilder);
  formSubmitted = false;

  _categoryItems = CATEGORY_ITEMS;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig){}
  
  ngOnInit(): void {
    this.initializeForm();
    // console.log(JSON.stringify(this.config.data));
  }

  initializeForm(){
    this.updateFormGroup = this.formBuilder.group({
      categoryId: [this.config.data.categoryId, [Validators.required]],
      categoryName: [this.config.data.categoryName, [Validators.required]],
      categoryType: [this.config.data.categoryType, [Validators.required]],
      userId: [this.config.data.userId, [Validators.required]],
    });
  }

  onSubmit(){
    this.formSubmitted = true;
    if (this.updateFormGroup.valid){
      if(this.updateFormGroup.get('categoryName')?.dirty || this.updateFormGroup.get('categoryType')?.dirty){
        
        //pass reactive form value to dto
        const dto: UpdateCategoryPayload = {
          categoryId  : this.updateFormGroup.get('categoryId')?.value,
          categoryName: this.updateFormGroup.get('categoryName')?.value,
          categoryType: this.updateFormGroup.get('categoryType')?.value,
          userId: this.updateFormGroup.get('userId')?.value
        };

        this.categoryService.updateCategory(dto).subscribe({
          next: (res) => {
            if(res.statusCode === 200){
              this.messageService.add({
                severity: 'success',
                summary: 'Success',
                detail: 'Category updated successfully',
                life: 3000
              });
              this.ref.close(true);
            }else {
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
          error: (err) => {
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
  }

  close(){
    this.ref.close();
  }

  isInvalid(controlName: string) {
    const control = this.updateFormGroup.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
}

}
