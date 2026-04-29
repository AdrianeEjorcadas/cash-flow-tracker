import { Component, inject, OnInit } from '@angular/core';
import { TransactionService } from '../transaction-service';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CategoryService } from '../../categories/category-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { FloatLabelModule } from 'primeng/floatlabel';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { CategoryOptionsPayload } from '../../categories/category-options-payload';
import { map, takeUntil } from 'rxjs';
import { SelectModule } from "primeng/select";
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { IftaLabelModule } from 'primeng/iftalabel';
import { AddTransactionPayload } from './add-transaction-payload';
import { toDateTimeOffset } from '../../../shared/utils/date-utils';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-add-transaction',
  imports: [InputTextModule, IftaLabelModule, ReactiveFormsModule, MessageModule, FloatLabelModule, AutoCompleteModule, SelectModule, InputNumberModule, DatePickerModule,],
  templateUrl: './add-transaction.html',
  styleUrl: './add-transaction.css',
})
export class AddTransaction implements OnInit {

  private messageService = inject(MessageService);
  private transactionService = inject(TransactionService);
  private categoryService = inject(CategoryService);
  // ref: DynamicDialogRef | undefined;

  // FORM
  transactionFormGroup! : FormGroup;
  formbuilder = inject(FormBuilder);
  formSubmitted = false;

  //DROPDOWN
  categories: CategoryOptionsPayload[] = [];
  loadingCategories: boolean = false;

  constructor(public config: DynamicDialogConfig, public ref: DynamicDialogRef){}

  ngOnInit(): void {
    this.initializeForm();
    this.loadCategories$();
  }

  loadCategories$(){
    this.categoryService.getCategoryOptions$(this.config.data).subscribe({
      next: (data) => {
        this.categories = data;
        console.log(this.transactionFormGroup.value);
        this.loadingCategories;
      }, 
      error: (err) => {
          console.error(err);
          this.loadingCategories = false;
      }
    });
  }

  initializeForm(){
    this.transactionFormGroup = this.formbuilder.group({
      userId: [this.config.data, [Validators.required]],
      transactionName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      category: [, [Validators.required]],
      amount: [, [Validators.required]],
      transactionDate: ['',[Validators.required]],
      note: ['', [Validators.maxLength(255)]]
    });
  }

  close(){
    this.ref?.close({cancelled: true});
  }


  submit(){
    this.formSubmitted = true;

    if (this.transactionFormGroup.valid){
      const dto : AddTransactionPayload = {
        userId : this.transactionFormGroup.value.userId,
        categoryId: this.transactionFormGroup.value.category,
        transactionName: this.transactionFormGroup.value.transactionName,
        amount: this.transactionFormGroup.value.amount,
        transactionDate: toDateTimeOffset(this.transactionFormGroup.value.transactionDate),
        note: this.transactionFormGroup.value.note
      };

      // console.log(dto);

      this.transactionService.postTransaction(dto).subscribe({
        next: (res) => {
          if(res.statusCode === 200){
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Transaction added successfully',
              life: 3000,
            });
            this.transactionFormGroup.reset();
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

  // search(event: AutoCompleteCompleteEvent){
  //   this.categoryService.getCategoryOptions$(this.config.data).pipe(
  //     map(
  //       categories => 
  //         categories.filter(c => 
  //           c.categoryName.toLowerCase().includes(event.query.toLowerCase())
  //         )
  //     ),
  //   ).subscribe({
  //     next: (data) => this.suggestions = data,
  //     error: (err) => console.error(err)
  //   });
  // }

   isInvalid(controlName: string) {
        const control = this.transactionFormGroup.get(controlName);
        return control?.invalid && (control.touched || this.formSubmitted);
    }

    isRequired(controlName: string){
      const control = this.transactionFormGroup.get(controlName);
      return control?.errors?.['required'];
    }

    isMinMaxLength(controlName: string) {
      const control = this.transactionFormGroup.get(controlName);
      return control?.errors?.['maxlength'] || control?.errors?.['minlength'];
    }

}
