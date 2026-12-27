import { Component } from '@angular/core';
import { RouterOutlet , RouterLink } from '@angular/router';

@Component({
   imports: [ RouterLink ],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {}
