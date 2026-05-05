import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword {
  userName!: string;
  
  private route = inject(ActivatedRoute)
  private title = inject(Title);

  constructor(){
    this.userName = this.route.snapshot.data['userName'];
    this.title.setTitle(`Change Password ~ ${this.userName}`);
  }}
