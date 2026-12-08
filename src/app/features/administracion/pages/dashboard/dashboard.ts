import { Component, computed, inject } from '@angular/core';
import { DecimalPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import { CotizacionService } from '../../../../core/services/cotizacion.service';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, DatePipe, RouterLink, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly catalogo = inject(CatalogoService);
  readonly servicio = inject(CotizacionService);
  readonly ferreterias = new Set(this.catalogo.productos.flatMap(p => p.ofertas.map(o => o.ferreteria))).size;
  readonly totalCotizado = computed(() => this.servicio.cotizaciones().reduce((s,c) => s+c.total,0));
  readonly recientes = computed(() => this.servicio.cotizaciones().slice(0,5));
  readonly categorias = this.catalogo.categorias.map(nombre => ({
    nombre, cantidad: this.catalogo.productos.filter(p => p.categoria === nombre).length
  }));
}
