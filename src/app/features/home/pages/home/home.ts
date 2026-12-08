import { Component, signal, inject } from '@angular/core';
import { CatalogoService, iconos } from '../../../../core/services/catalogo.service';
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

  readonly catalogo=inject(CatalogoService);
  get categorias(){return this.catalogo.categorias.map(nombre=>({nombre,icono:iconos[nombre]??'construction'}));}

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
