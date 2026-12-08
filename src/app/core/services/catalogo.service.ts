import { Injectable } from '@angular/core';
import { Producto } from '../models/catalogo.model';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  readonly categorias = ['Construcción', 'Herramientas', 'Pinturas', 'Electricidad', 'Plomería', 'Jardinería'];
  readonly productos: readonly Producto[] = [
    { id: 1, nombre: 'Cemento gris 42.5 kg', categoria: 'Construcción', descripcion: 'Saco de cemento de uso general', icono: 'foundation', ofertas: [{ ferreteria: 'Demo Norte', precio: 520 }, { ferreteria: 'Demo Central', precio: 495 }] },
    { id: 2, nombre: 'Taladro inalámbrico 20 V', categoria: 'Herramientas', descripcion: 'Taladro con batería recargable', icono: 'handyman', ofertas: [{ ferreteria: 'Demo Norte', precio: 4250 }, { ferreteria: 'Demo Central', precio: 4590 }] },
    { id: 3, nombre: 'Pintura blanca 1 galón', categoria: 'Pinturas', descripcion: 'Pintura para interiores', icono: 'format_paint', ofertas: [{ ferreteria: 'Demo Norte', precio: 1250 }, { ferreteria: 'Demo Central', precio: 1190 }] },
    { id: 4, nombre: 'Bombillo LED 12 W', categoria: 'Electricidad', descripcion: 'Bombillo de bajo consumo', icono: 'lightbulb', ofertas: [{ ferreteria: 'Demo Norte', precio: 180 }, { ferreteria: 'Demo Central', precio: 165 }] },
    { id: 5, nombre: 'Tubo PVC 1/2 pulgada', categoria: 'Plomería', descripcion: 'Tubo para instalaciones de agua', icono: 'plumbing', ofertas: [{ ferreteria: 'Demo Norte', precio: 210 }, { ferreteria: 'Demo Central', precio: 195 }] },
    { id: 6, nombre: 'Manguera de jardín 15 m', categoria: 'Jardinería', descripcion: 'Manguera flexible para riego', icono: 'yard', ofertas: [{ ferreteria: 'Demo Norte', precio: 890 }, { ferreteria: 'Demo Central', precio: 950 }] },
  ];
  obtener(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }
  mejorPrecio(p: Producto): number {
    return Math.min(...p.ofertas.map(o => o.precio));
  }
}
