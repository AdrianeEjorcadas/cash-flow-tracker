import { NgOptimizedImage } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../../shared/services/auth-service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterUserDto } from './registerUserDto';
import { ReactiveFormsModule } from '@angular/forms';
import { first } from 'rxjs';
import { compareInputValidator, CompareInputValidatorDirective } from '../../../shared/validators/confirm-equal-validator';
import { MessageModule } from 'primeng/message';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [NgOptimizedImage, ReactiveFormsModule, MessageModule, CompareInputValidatorDirective, CommonModule,],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  private messageService = inject(MessageService);
  private authService = inject(AuthService);
  private router = inject(Router);

  public registerFormGroup! : FormGroup;
  formBuilder = inject(FormBuilder);
  formSubmitted: boolean = false;

  registerUserDto : RegisterUserDto = {
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  };


  ngOnInit(): void {
    this.initializedForm();
  }

  initializedForm(){
    this.registerFormGroup = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, 
                      Validators.minLength(8), 
                      Validators.pattern('^(?=.*\\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^a-zA-Z0-9]).+$')]],
      confirmPassword: ['', Validators.required],
      },
      { validators: [compareInputValidator(['password', 'confirmPassword'])] }  
    )
  }

  onSubmit(){
    if (this.registerFormGroup.valid){
      this.formSubmitted = true;

      const dto: RegisterUserDto = {
        firstName: this.registerFormGroup.value.firstName,
        lastName: this.registerFormGroup.value.lastName,
        email: this.registerFormGroup.value.email,
        password: this.registerFormGroup.value.password
      };

      this.authService.registerUser(dto).subscribe({
        next: (res) => {
          if (res.statusCode === 200){
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: res.message,
              life: 3000,
            });
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: res.message,
              life: 3000,
            });
          }
          this.formSubmitted = false; // reset flag after operation
          this.router.navigate(['/login']);
        },
        error: (err) =>{
          this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: err.message,
              life: 3000,
          });
          this.formSubmitted = false; // reset flag after operation / error
        }
      });

      this.registerFormGroup.reset();
    }
  }

   isInvalid(controlName: string) {
      const control = this.registerFormGroup.get(controlName);
      return control?.invalid && (control.touched || this.formSubmitted);
  }

}
