import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../shared/services/auth-service';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { NgOptimizedImage, NgClass } from '@angular/common';
import { LoginDto } from '../../../shared/models/auth/login-dto';
import { MessageModule } from 'primeng/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, IconFieldModule, InputIconModule, InputTextModule, NgOptimizedImage, MessageModule, NgClass],
  providers: [MessageService],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  messageService = inject(MessageService);
  authService = inject(AuthService);
  private router = inject(Router);

  public loginFormGroup! : FormGroup;
  formBuilder = inject(FormBuilder);
  formSubmitted: boolean = false;

  loginDto : LoginDto = {
    email: '',
    password: ''
  };

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(){
    this.loginFormGroup = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, 
                      Validators.minLength(8), 
                      Validators.pattern('^(?=.*\\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^a-zA-Z0-9]).+$')]]
    });
  }

  onSubmit(){
    if(this.loginFormGroup.valid){
      this.formSubmitted = true;
      const dto : LoginDto = {
        email : this.loginFormGroup.value.email,
        password : this.loginFormGroup.value.password
      };
      this.authService.login(dto).subscribe({
        next: (res) => {
          if (res.statusCode === 200){
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: res.message,
              life: 3000,
            });
            this.loginFormGroup.reset();   // ✅ reset only on success
            this.router.navigate(['/home']);
          } else if(res.statusCode === 401) {
            this.messageService.add({
              severity: 'error',
              summary: 'Login Failed',
              detail: res.message,
              life: 3000
            });
            this.loginFormGroup.reset();
          }
        }, 
        error: () =>{
          this.messageService.add({
            severity: 'error',
            summary: 'Error on login',
            detail: 'Something went wrong',
            life: 3000
          });
        }
      });
      
      this.formSubmitted = false;
    }
  }

  

   isInvalid(controlName: string) {
      const control = this.loginFormGroup.get(controlName);
      return control?.invalid && (control.touched || this.formSubmitted);
  }

}
