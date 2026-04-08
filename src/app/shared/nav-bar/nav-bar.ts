import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  
  isNavToggle: boolean = false;
  isUserNavToggle: boolean = false;
  
  toggleNavbar() {
    this.isNavToggle = !this.isNavToggle;
  }

  toggleUserNav(){
    this.isUserNavToggle = !this.isUserNavToggle;
    console.log(this.isUserNavToggle);
  }
}
