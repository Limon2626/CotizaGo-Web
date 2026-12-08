import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CatalogoService } from '../../../../core/services/catalogo.service';

@Component({
  selector: 'app-productos-list',
  imports: [RouterLink, FormsModule, DecimalPipe, MatIconModule],
  templateUrl: './productos-list.html',
  styleUrl: './productos-list.css',
})
export class ProductosList {
  readonly catalogo = inject(CatalogoService);
  readonly busqueda = signal('');
  readonly categoria = signal('');
  readonly orden = signal('nombre');
  private normalizar(s: string): string {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  readonly resultados = computed(() => {
    const q = this.normalizar(this.busqueda());
    const items = this.catalogo.productos.filter(p =>
      (!this.categoria() || p.categoria === this.categoria()) &&
      this.normalizar(p.nombre + ' ' + p.descripcion + ' ' + p.categoria).includes(q));
    return items.sort((a,b) => this.orden() === 'precio'
      ? this.catalogo.mejorPrecio(a) - this.catalogo.mejorPrecio(b)
      : this.orden() === 'precio-desc'
      ? this.catalogo.mejorPrecio(b) - this.catalogo.mejorPrecio(a)
      : a.nombre.localeCompare(b.nombre, 'es'));
  });
  constructor() {
    inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      this.busqueda.set(params.get('buscar') ?? '');
      this.categoria.set(params.get('categoria') ?? '');
    });
  }
  limpiar(): void {
    this.busqueda.set('');
    this.categoria.set('');
    this.orden.set('nombre');
  }
}
