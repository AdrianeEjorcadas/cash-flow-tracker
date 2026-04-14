import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './shared/nav-bar/nav-bar';
import { Footer } from './shared/footer/footer';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, Footer, ToastModule, ConfirmDialogModule],
  templateUrl: './app.html',
  providers: [MessageService, ConfirmationService],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cash-flow-tracker');
}
