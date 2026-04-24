import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../shared/services/auth-service';
import { MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { compareInputValidator } from '../../../shared/validators/confirm-equal-validator';
import { ResetPasswordDto } from './reset-password-dto';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, NgOptimizedImage],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword implements OnInit{
  
  private authService = inject(AuthService);
  private messageService = inject(MessageService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  
  resetPasswordFormGroup! : FormGroup;
  fb = inject(FormBuilder);
  formSubmitted : boolean = false;

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(){
    this.resetPasswordFormGroup = this.fb.group({
      userId: [this.route.snapshot.queryParamMap.get('userId') ?? "", [Validators.required]],
      token: [this.route.snapshot.queryParamMap.get('token') ?? "", [Validators.required]],
      newPassword: ['', [Validators.required, 
                      Validators.minLength(8), 
                      Validators.pattern('^(?=.*\\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^a-zA-Z0-9]).+$')]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: [compareInputValidator(['newPassword', 'confirmPassword'])] }
    );
  }

  onSubmit(){
    if(this.resetPasswordFormGroup.valid){
      this.formSubmitted = true;

      const dto : ResetPasswordDto = {
        userId : this.resetPasswordFormGroup.value.userId,
        token : this.resetPasswordFormGroup.value.token,
        newPassword : this.resetPasswordFormGroup.value.newPassword
      };

      // console.log(dto);
      this.authService.resetPassword(dto).subscribe({
        next: (res) => {
          if(res.statusCode === 200){
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: res.message,
              life: 3000,
            });
          } else if (res.statusCode === 400){
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: res.message,
              life: 3000,
            });
          }
          this.formSubmitted = false;
          this.resetPasswordFormGroup.reset();
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: err.message,
              life: 3000,
          });
          this.formSubmitted = false;
          this.resetPasswordFormGroup.reset();
        } 
      });
    }
  }


}
