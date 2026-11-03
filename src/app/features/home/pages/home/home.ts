import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-home',
  imports: [FormsModule, MatIconModule, MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly busqueda = signal('');

  readonly categorias = [
    { nombre: 'Construcción', icono: 'foundation' },
    { nombre: 'Herramientas', icono: 'handyman' },
    { nombre: 'Pinturas', icono: 'format_paint' },
    { nombre: 'Electricidad', icono: 'electrical_services' },
    { nombre: 'Plomería', icono: 'plumbing' },
    { nombre: 'Jardinería', icono: 'yard' },
  ];

  constructor(private router: Router) {}

  buscar(): void {
    const termino = this.busqueda().trim();

    if (!termino) return;

    this.router.navigate(['/productos'], {
      queryParams: { buscar: termino },
    });
  }

  buscarCategoria(categoria: string): void {
    this.router.navigate(['/productos'], {
      queryParams: { categoria },
    });
  }
}
