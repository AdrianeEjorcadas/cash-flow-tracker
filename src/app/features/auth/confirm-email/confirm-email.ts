import { NgOptimizedImage, Location } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../../shared/services/auth-service';
import { ConfirmEmailDto } from './confirm-email-dto';

@Component({
  selector: 'app-confirm-email',
  imports: [NgOptimizedImage, ProgressSpinnerModule,],
  templateUrl: './confirm-email.html',
  styleUrl: './confirm-email.css',
})
export class ConfirmEmail implements OnInit{

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private authService = inject(AuthService);
  private messageService = inject(MessageService);


  ngOnInit(): void {
    this.confirmEmail();
    this.redirectToLogin();
  }

  redirectToLogin(){
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 3000);
  }


  confirmEmail(){
    const dto : ConfirmEmailDto = {
      userId : this.route.snapshot.queryParamMap.get('userId') ?? "",
      token: this.route.snapshot.queryParamMap.get('token') ?? ""
    };

    this.authService.confirmEmail(dto).subscribe({
      next: (res) => {
        if(res.statusCode === 200){
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: res.message,
            life: 3000,
          });
        }
      },
      error: (err) => {
        this.messageService.add({
            severity: 'error',
            summary: 'Login Failed',
            detail: "Invalid credentials",
            life: 3000
        });
      }
    });
  }

}
