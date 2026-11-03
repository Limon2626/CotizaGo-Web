import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-header',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly isLoggedIn = signal(sessionStorage.getItem('cotizago_demo_login') === 'true');

  readonly userName = signal(sessionStorage.getItem('cotizago_demo_user') || 'Usuario');

  constructor(private router: Router) {}

  logout(): void {
    // Eliminar los datos de la sesión simulada
    sessionStorage.removeItem('cotizago_demo_login');
    sessionStorage.removeItem('cotizago_demo_user');

    // Actualizar el estado del Header
    this.isLoggedIn.set(false);
    this.userName.set('Usuario');

    // Redirigir a la página principal
    this.router.navigateByUrl('/');
  }
}
