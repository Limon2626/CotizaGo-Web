import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../../environments/environment';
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
  imports: [FormsModule, DecimalPipe, DatePipe, RouterLink, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private http=inject(HttpClient);
  tipo='categorias'; id=1; nombre=''; relacion=1; sucursal=1; monto=0; direccion=''; latitud:number|null=null; longitud:number|null=null;
  readonly mensaje=signal('');
  readonly guardando=signal(false);
  async guardar():Promise<void>{
    if(this.guardando())return;
    this.guardando.set(true);this.mensaje.set('');
    const tipo=this.tipo;
    const data=tipo==='precios'?{idProducto:this.relacion,idSucursal:this.sucursal,monto:this.monto}:tipo==='productos'?{nombre:this.nombre,idCategoria:this.relacion}:tipo==='sucursales'?{nombre:this.nombre,idFerreteria:this.relacion,direccion:this.direccion,latitud:this.latitud,longitud:this.longitud}:{nombre:this.nombre};
    try{await firstValueFrom(this.http.put(environment.apiUrl+'/admin/'+tipo+(tipo==='precios'?'':'/'+this.id),data));this.mensaje.set('Registro guardado correctamente.');await this.catalogo.cargar();}catch{this.mensaje.set('No se pudo guardar. Revisa los datos y permisos.');}finally{this.guardando.set(false);}
  }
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
  get ferreterias(){return this.catalogo.tiendas().length;}
  readonly totalCotizado = computed(() => this.servicio.cotizaciones().reduce((s,c) => s+c.total,0));
  readonly recientes = computed(() => this.servicio.cotizaciones().slice(0,5));
  get categorias(){return this.catalogo.categorias.map(nombre=>({nombre,cantidad:this.catalogo.productos.filter(p=>p.categoria===nombre).length}));}
}
