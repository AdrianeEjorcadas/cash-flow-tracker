import { Component } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FieldsetModule } from 'primeng/fieldset';

@Component({
  selector: 'app-transaction-details',
  imports: [FieldsetModule, DialogModule,],
  templateUrl: './transaction-details.html',
  styleUrl: './transaction-details.css',
})
export class TransactionDetails {

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig){}
}
