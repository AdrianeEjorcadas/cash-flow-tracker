import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { userDetails } from '../models/auth/user-details-payload';
import { AuthService } from '../services/auth-service';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar implements OnInit{
  
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  private cdr = inject(ChangeDetectorRef);

  public userDetails : userDetails | undefined;

  isNavToggle: boolean = false;
  isUserNavToggle: boolean = false;
  isMobileButtonToggle: boolean = false;
  
  ngOnInit(): void {
    this.loadUserDetails();
  }

  loadUserDetails(){
    this.authService.loadUser().subscribe({
      next: (res) => {
        this.userDetails = res.data;
        this.cdr.detectChanges();
        // console.log(this.userDetails);
      }
    });
  }

  toggleNavbar() {
    this.isNavToggle = !this.isNavToggle;
  }

  toggleUserNav(){
    this.isUserNavToggle = !this.isUserNavToggle;
    console.log(this.isUserNavToggle);
  }

  toggleMobileButton(){
    this.isMobileButtonToggle = !this.isMobileButtonToggle;
  }

  logout(){
    this.confirmationService.confirm({
      message: "Are you sure you want to Logout?",
      header: 'Confirm Logout',
      icon: 'pi pi-question-circle',
      accept: () => {
        this.doLogout();
      }
    });
  }

  doLogout(){
    this.authService.logout().subscribe({
      next: (res) => {
        if (res.statusCode === 200){
          this.router.navigate(['/login']);
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: res.message,
            life: 3000,
          });
        }
      }
    });
  }
}
