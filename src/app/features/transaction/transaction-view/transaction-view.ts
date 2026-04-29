import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { TransactionParameteres } from '../../../shared/models/search-parameters';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../shared/services/auth-service';
import { TransactionService } from '../transaction-service';
import { userDetails } from '../../../shared/models/auth/user-details-payload';
import { finalize } from 'rxjs';
import { ConfirmationService, MessageService } from 'primeng/api';
import { GetTransactionPayload } from '../get-transaction-payload';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Metadata } from '../../../shared/models/metadata';
import { PaginatorModule, Paginator } from 'primeng/paginator';
import { MenuModule } from 'primeng/menu';
import {ButtonModule} from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TransactionDetails } from '../transaction-details/transaction-details';
import { AddTransaction } from '../add-transaction/add-transaction';
import { DeleteTransactionPayload } from '../delete-transaction-payload';
import { UpdateTransaction } from '../update-transaction/update-transaction';

@Component({
  selector: 'app-transaction-view',
  imports: [FormsModule, FormsModule, CommonModule, ReactiveFormsModule, DatePipe, CurrencyPipe, PaginatorModule, MenuModule, ButtonModule, TooltipModule],
  providers: [DialogService,],
  templateUrl: './transaction-view.html',
  styleUrl: './transaction-view.css',
})
export class TransactionView implements OnInit {
  
  private authService = inject(AuthService);
  private transactionService = inject(TransactionService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);
  private confirmationService = inject(ConfirmationService);

  // Dialog
  ref: DynamicDialogRef<any> | null = null;

  userDetails: userDetails | undefined;

  // transaction items
  transactions : GetTransactionPayload[] = [];
  
  // table variables
  isLoading = signal(true);

    //paginator
    paginatorMetadata : Metadata | null = null;
  
  searchParams: TransactionParameteres = {
    pageNumber: 1,
    pageSize: 10,
    searchTerm: '',
    isArchived: false,
    isDeleted: false,
    userId: "",
  }

  // @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadUserDetails();
  }


  onPageChange(event: any) {
    this.searchParams.pageNumber = (event.page ?? 0) + 1;
    this.searchParams.pageSize = event.rows ?? 10;

    this.getTransactions$();
  }

  getMenuItems(transaction: GetTransactionPayload){
    return [
      {
        label: 'View details',
        icon: 'pi pi-eye',
        styleClass: 'text-green-500',
        command: () => this.viewTransaction(transaction)
      },
      { 
        label: 'Edit', 
        icon: 'pi pi-fw pi-pencil', 
        styleClass: 'text-blue-500',
        command: () => this.editTransaction(transaction)
      },
      {
        label: 'Delete', 
        icon: 'pi pi-fw pi-trash', 
        styleClass: 'text-red-500',
        command: () => this.deleteTransaction(transaction)
      }
    ]
  }

  loadUserDetails(){
    this.authService.loadUser().subscribe({
      next: (res) => {
        this.userDetails = res.data;
        
        this.searchParams = {
          ...this.searchParams,
          userId: this.authService.user?.userId ?? "",
        }
        this.getTransactions$();
      }      
    });
  }

  getTransactions$(){
    this.isLoading.set(true);
    this.transactionService.getTransactions$(this.searchParams)
    .pipe(
      finalize(() =>{
        this.isLoading.set(false);
      })
    )
    .subscribe({
      next: (res) => {
        if(res.statusCode === 200){
          // this.transactions = res.data.transactions;
          console.log(res.data);
          this.transactions = res.data.transactions;
          this.paginatorMetadata = res.data.metadata;
          // console.log(`${this.transactions}`);
        }
      },
      error: (err) => {
        this.messageService.add({
            severity: 'info',
            summary: 'No Transaction',
            detail: 'No registered transaction.',
            life: 3000
        });
      }
    });
  }


  refresh(){
    this.searchParams.searchTerm = "";
    this.getTransactions$();
  }

  search(){
    this.getTransactions$();
  }

  addTransaction(){
    this.ref = this.dialogService.open(AddTransaction, {
      header: 'Add transaction',
      width: '300px',
      modal: true,
      closable: true,
      data: this.userDetails?.userId
    });

    this.ref?.onClose.subscribe((isSuccess: boolean) => {
      if(isSuccess){
        this.getTransactions$();
      }
    });
  }

  // ITEM MENU FUNCTIONALITIES
  viewTransaction(transaction: GetTransactionPayload){
    this.ref = this.dialogService.open(TransactionDetails, {
      header: 'Transaction details',
      width: '300px',
      height: '250px',
      modal: true,
      closable: true,
      data: transaction
    });

  }

  editTransaction(transaction: GetTransactionPayload){
    this.ref =this.dialogService.open(UpdateTransaction, {
      header: 'Update transaction',
      width: '300px',
      modal: true,
      closable: true,
      data: transaction
    });

    this.ref?.onClose.subscribe((isUpdated: boolean) => {
      if (isUpdated)
         this.getTransactions$();
    });
  }

  deleteTransaction(transaction: GetTransactionPayload){
    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${transaction.transactionName}?`,
      header: 'Confirm delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () =>{
        var dto: DeleteTransactionPayload = {
          transactionId : transaction.transactionId,
          userId : transaction.userId
        };
        
        this.transactionService.deleteTransaction(dto).subscribe({
          next: (res) => {
            if (res.statusCode === 200){
              this.getTransactions$();
              this.messageService.add(
                {
                  severity: 'success',
                  summary: 'Deleted',
                  detail: `${transaction.transactionName} has been removed`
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
