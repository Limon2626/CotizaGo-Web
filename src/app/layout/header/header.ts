import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [RouterLink, MatIconModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly isLoggedIn = signal(sessionStorage.getItem('cotizago_demo_login') === 'true');

  constructor(private router: Router) {}

  logout(): void {
    sessionStorage.removeItem('cotizago_demo_login');
    this.isLoggedIn.set(false);
    this.router.navigateByUrl('/login');
  }
}
