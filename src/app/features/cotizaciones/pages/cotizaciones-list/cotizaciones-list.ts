import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe } from '@angular/common';
import { CotizacionService } from '../../../../core/services/cotizacion.service';
@Component({selector:'app-cotizaciones-list',imports:[RouterLink,DatePipe,DecimalPipe],templateUrl:'./cotizaciones-list.html',styleUrl:'./cotizaciones-list.css'})
export class CotizacionesList {
  readonly servicio=inject(CotizacionService);
  readonly error=signal('');
  async eliminar(id:string):Promise<void> {
    if(!window.confirm('¿Eliminar esta cotización?'))return;
    try {await this.servicio.eliminar(id);this.error.set('');}catch{this.error.set('No se pudo eliminar la cotización.');}
  }
}
