import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-profile',
  imports: [],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css',
})
export class EditProfile {
  userName!: string;
  
  private route = inject(ActivatedRoute)
  private title = inject(Title);

  constructor(){
    this.userName = this.route.snapshot.data['userName'];
    this.title.setTitle(`Edit Profile ~ ${this.userName}`);
  }
}
