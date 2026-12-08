import { Injectable, signal } from '@angular/core';
import { Cotizacion, LineaCotizacion } from '../models/cotizacion.model';

@Injectable({ providedIn: 'root' })
export class CotizacionService {
  private readonly clave = 'cotizago_demo_cotizaciones';
  private readonly datos = signal<Cotizacion[]>(this.leer());
  readonly cotizaciones = this.datos.asReadonly();

  private leer(): Cotizacion[] {
    try {
      const datos = JSON.parse(localStorage.getItem(this.clave) ?? '[]');
      return Array.isArray(datos) ? datos : [];
    } catch { return []; }
  }

  guardar(lineas: LineaCotizacion[]): void {
    const cotizacion: Cotizacion = {
      id: crypto.randomUUID(),
      fecha: new Date().toISOString(),
      lineas: lineas.map(l => ({ ...l })),
      total: lineas.reduce((s,l) => s + l.precio*l.cantidad, 0),
    };
    const datos = [cotizacion, ...this.datos()];
    localStorage.setItem(this.clave, JSON.stringify(datos));
    this.datos.set(datos);
  }

  eliminar(id: string): void {
    const datos = this.datos().filter(c => c.id !== id);
    localStorage.setItem(this.clave, JSON.stringify(datos));
    this.datos.set(datos);
  }
}
