import { AfterViewInit, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CategoryOptionsPayload } from '../../categories/category-options-payload';
import { InputTextModule } from 'primeng/inputtext';
import { IftaLabelModule } from 'primeng/iftalabel';
import { FloatLabelModule } from 'primeng/floatlabel';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { MessageModule } from 'primeng/message';
import { CategoryService } from '../../categories/category-service';
import { TransactionService } from '../transaction-service';
import { MessageService } from 'primeng/api';
import { UpdateTransactionPayload } from './update-transaction-payload';
import { toDateTimeOffset } from '../../../shared/utils/date-utils';
@Component({
  selector: 'app-update-transaction',
  imports: [ReactiveFormsModule, MessageModule, InputTextModule, IftaLabelModule, FloatLabelModule, SelectModule, InputNumberModule, DatePickerModule,],
  templateUrl: './update-transaction.html',
  styleUrl: './update-transaction.css',
})
export class UpdateTransaction implements OnInit {

  private categoryService = inject(CategoryService);
  private transactionService = inject(TransactionService);
  private messageService = inject(MessageService);
  private cd = inject(ChangeDetectorRef); // use to re-render view to cater data forms bounded changes


  constructor(public config: DynamicDialogConfig, public ref: DynamicDialogRef){}

  // FORM
  transactionFormGroup! : FormGroup;
  formbuilder = inject(FormBuilder);
  formSubmitted = false;

  // DROPDOWN
  categories: CategoryOptionsPayload[] = [];
  loadingCategories: boolean = false;
  
  
  ngOnInit(): void {
    // console.log(this.config);
    this.initializedForm();
    this.loadCategories$();
  }

  // ngAfterViewInit(): void {
  //   this.loadCategories$();
  // }

  initializedForm(){
    const transaction = this.config.data;

    this.transactionFormGroup = this.formbuilder.group({
      userId: [transaction.userId, [Validators.required]],
      transactionName: [transaction.transactionName, [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      category: [transaction.categoryId, [Validators.required]],
      amount: [transaction.amount, [Validators.required]],
      transactionDate: [new Date(transaction.transactionDate),[Validators.required]],
      note: [transaction.note || '', [Validators.maxLength(255)]]
    });

    // console.log(this.transactionFormGroup.value);
  }

  loadCategories$(){
    this.categoryService.getCategoryOptions$(this.config.data.userId).subscribe({
      next: (data) => {
        this.categories = data;
        console.log(this.transactionFormGroup.value);
        this.loadingCategories;
        this.cd.detectChanges(); // force angular to check data bindings
      }, 
      error: (err) => {
          console.error(err);
          this.loadingCategories = false;
      }
    });
  }

  submit(){
    this.formSubmitted = true;

    if(this.transactionFormGroup.valid && this.transactionFormGroup.dirty){
      const dto: UpdateTransactionPayload = {
        transactionId: this.config.data.transactionId,
        userId: this.transactionFormGroup.value.userId,
        categoryId: this.transactionFormGroup.value.category,
        transactionName: this.transactionFormGroup.value.transactionName,
        amount: this.transactionFormGroup.value.amount,
        transactionDate: toDateTimeOffset(this.transactionFormGroup.value.transactionDate),
        note: this.transactionFormGroup.value.note
      };

      this.transactionService.patchTransaction(dto).subscribe({
        next: (res) => {
          if(res.statusCode === 200){
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Transaction updated successfully',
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
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: err.message,
            life: 3000,
          });
          console.log(err.message);
          this.ref.close(false);
          this.formSubmitted = false;
        }
      });
    }
  }

  close(){
    this.ref?.close(false);
  }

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
