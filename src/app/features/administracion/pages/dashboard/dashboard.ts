import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import { CotizacionService } from '../../../../core/services/cotizacion.service';

import { ApiService } from '../../../../core/services/api.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, DatePipe, RouterLink, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly api = inject(ApiService);
  readonly estadoApi = signal('Sin comprobar');
  readonly cargandoApi = signal(false);
  comprobarApi(): void {
    this.cargandoApi.set(true);
    this.estadoApi.set('Comprobando...');
    this.api.health().pipe(finalize(() => this.cargandoApi.set(false))).subscribe({
      next: r => this.estadoApi.set(r.nombre + ' · ' + r.estado + ' · v' + r.version),
      error: () => this.estadoApi.set('No se pudo conectar con la API. Revisa HTTPS y CORS.'),
    });
  }
  readonly catalogo = inject(CatalogoService);
  readonly servicio = inject(CotizacionService);
  readonly ferreterias = new Set(this.catalogo.productos.flatMap(p => p.ofertas.map(o => o.ferreteria))).size;
  readonly totalCotizado = computed(() => this.servicio.cotizaciones().reduce((s,c) => s+c.total,0));
  readonly recientes = computed(() => this.servicio.cotizaciones().slice(0,5));
  readonly categorias = this.catalogo.categorias.map(nombre => ({
    nombre, cantidad: this.catalogo.productos.filter(p => p.categoria === nombre).length
  }));
}
