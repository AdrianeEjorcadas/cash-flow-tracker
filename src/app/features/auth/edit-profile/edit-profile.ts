import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';
import { MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { last } from 'rxjs';

@Component({
  selector: 'app-edit-profile',
  imports: [],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css',
})
export class EditProfile implements OnInit{
  userName!: string;
  
  private route = inject(ActivatedRoute)
  private title = inject(Title);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  messageService = inject(MessageService);

  updateProfileFormGroup! : FormGroup;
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
    this.title.setTitle(`Edit Profile ~ ${this.userName}`);
    // this.cdr.detectChanges();
  }

  initializeForm(){
    this.updateProfileFormGroup = this.fb.group({
      userId: [this.authService.user?.userId],
      firstName: ['', Validators.required],
      lastName: ['', ]
    });
  }


}
