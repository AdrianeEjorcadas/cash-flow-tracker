import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';
import { userDetails } from '../../../shared/models/auth/user-details-payload';
import { NgOptimizedImage } from '@angular/common';
import { PrimeIcons, MenuItem } from 'primeng/api';

@Component({
  selector: 'app-account-settings',
  imports: [NgOptimizedImage, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './account-settings.html',
  styleUrl: './account-settings.css',
})
export class AccountSettings implements OnInit {
  userName!: string;
  public userDetails : userDetails | undefined;

  private route = inject(ActivatedRoute);
  private title = inject(Title);
  private authService = inject(AuthService);
  cdr = inject(ChangeDetectorRef);

  constructor(){
    this.userName = this.route.snapshot.data['userName'];
    this.title.setTitle(`Account Settings ~ ${this.userName}`);
  }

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


}
