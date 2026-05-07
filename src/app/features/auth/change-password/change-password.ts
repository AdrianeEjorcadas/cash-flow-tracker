import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';
import { MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { A11yModule } from "@angular/cdk/a11y";
import { compareInputValidator } from '../../../shared/validators/confirm-equal-validator';
import { ChangePasswordPayload } from './change-password-payload';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule, A11yModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword implements OnInit {
  userName!: string;
  
  private route = inject(ActivatedRoute)
  private title = inject(Title);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  messageService = inject(MessageService);

  changePasswordFormGroup! : FormGroup;
  fb = inject(FormBuilder);
  formSubmitted : boolean = false;

  constructor(){
  }

  ngOnInit(): void {
    this.setTitlePage();
    this.initializeForm();
  }

  setTitlePage(){
    this.userName = this.route.parent?.snapshot.data['userName'];
    this.title.setTitle(`Change Password ~ ${this.userName}`);
    // this.cdr.detectChanges();
  }

  initializeForm() {
    this.changePasswordFormGroup = this.fb.group({
      userId: [this.authService.user?.userId],
      currentPassword: ['',    
        Validators.required],
      newPassword: ['',   [
        Validators.required,
        Validators.minLength(8), 
        Validators.pattern('^(?=.*\\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^a-zA-Z0-9]).+$')]],
      confirmPassword: ['', [Validators.required]]
    },{
      validators: [compareInputValidator(['newPassword', 'confirmPassword'])]
    });
  }

  onSubmit(){
    if(this.changePasswordFormGroup.valid){
      this.formSubmitted = true;

      const dto : ChangePasswordPayload = {
        userId: this.changePasswordFormGroup.value.userId,
        currentPassword: this.changePasswordFormGroup.value.currentPassword,
        newPassword: this.changePasswordFormGroup.value.newPassword
      };

      console.log(dto);

      this.authService.changePassword(dto).subscribe({
        next: (res) => {
          if(res.statusCode === 200){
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
          this.formSubmitted = false;
          this.changePasswordFormGroup.reset();
        },
        error: (err) =>{
          this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: err.message,
              life: 3000,
          });
          this.formSubmitted = false;
          this.changePasswordFormGroup.reset();
        }
      });
    }
  }

  
}
