import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  
  isNavToggle: boolean = false;
  isUserNavToggle: boolean = false;
  isMobileButtonToggle: boolean = false;
  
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
