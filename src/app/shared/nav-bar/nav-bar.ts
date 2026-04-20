import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { userDetails } from '../models/auth/user-details-payload';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar implements OnInit{
  
  private authService = inject(AuthService);
  userDetails : userDetails | undefined;

  isNavToggle: boolean = false;
  isUserNavToggle: boolean = false;
  isMobileButtonToggle: boolean = false;
  
  ngOnInit(): void {

  }

  loadUserDetails(){
    this.authService.laodUser().subscribe();
    this.userDetails = this.authService.user;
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
}
