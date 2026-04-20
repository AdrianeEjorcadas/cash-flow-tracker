import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from '../../../shared/nav-bar/nav-bar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-main-page',
  imports: [NavBar, Footer, RouterOutlet],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {}
