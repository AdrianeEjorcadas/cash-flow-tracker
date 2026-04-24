import { NgOptimizedImage,  } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../shared/services/auth-service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { ForgotPasswordDto } from './forgot-password-dto';

@Component({
  selector: 'app-forgot-password',
  imports: [NgOptimizedImage, ReactiveFormsModule, ],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword implements OnInit {
  private authService = inject(AuthService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  formGroup!: FormGroup;
  fb = inject(FormBuilder);
  formSubmitted: boolean = false;

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(){
    this.formGroup = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(){
    if(this.formGroup.valid){
      this.formSubmitted = true;

      const dto : ForgotPasswordDto = {
        email : this.formGroup.value.email
      }

      this.authService.forgotPassword(dto).subscribe({
        next: (res) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: res.message,
            life: 3000
          });
          this.formGroup.reset();
          this.formSubmitted = false;
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Bad Request',
            detail: err.message,
            life: 3000
          });
          this.formSubmitted = false;
        }
      });
    }
  }

}
