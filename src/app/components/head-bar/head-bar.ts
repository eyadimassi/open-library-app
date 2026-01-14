import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-head-bar',
  imports: [],
  standalone: true,
  templateUrl: './head-bar.html',
  styleUrl: './head-bar.css',
})
export class HeadBar {
  private router = inject(Router);
  goHome() {
    this.router.navigate(['/']);
  }
}
