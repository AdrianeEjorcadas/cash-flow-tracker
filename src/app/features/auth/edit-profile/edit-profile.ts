import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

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

  constructor(){
  }

  ngOnInit(): void {
    this.setTitlePage();
  }

  setTitlePage(){
    this.userName = this.route.parent?.snapshot.data['userName'];
    this.title.setTitle(`Edit Profile ~ ${this.userName}`);
    // this.cdr.detectChanges();
  }
}
