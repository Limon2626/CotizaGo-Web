import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Producto } from '../models/catalogo.model';
export interface Ferreteria {id:number;nombre:string;telefono:string|null;sitioWeb:string|null;}
export interface Sucursal {id:number;idFerreteria:number;nombre:string;direccion:string|null;latitud:number|null;longitud:number|null;}
export const iconos:Record<string,string>={'Construcción':'foundation','Herramientas':'handyman','Pinturas':'format_paint','Electricidad':'lightbulb','Plomería':'plumbing','Jardinería':'yard'};
@Injectable({providedIn:'root'})
export class CatalogoService {
  private http=inject(HttpClient);
  private datos=signal<Producto[]>([]);
  private cats=signal<string[]>([]);
  readonly tiendas=signal<Ferreteria[]>([]);
  readonly sucursales=signal<Sucursal[]>([]);
  readonly error=signal('');
  readonly cargando=signal(true);
  get productos():readonly Producto[]{return this.datos();}
  get categorias():readonly string[]{return this.cats();}
  constructor(){void this.cargar();}
  async cargar():Promise<void>{
    this.cargando.set(true);this.error.set('');
    try{
      const [productos,categorias,tiendas,sucursales]=await Promise.all([
        firstValueFrom(this.http.get<Producto[]>(environment.apiUrl+'/productos')),
        firstValueFrom(this.http.get<{nombre:string}[]>(environment.apiUrl+'/categorias')),
        firstValueFrom(this.http.get<Ferreteria[]>(environment.apiUrl+'/ferreterias')),
        firstValueFrom(this.http.get<Sucursal[]>(environment.apiUrl+'/sucursales'))
      ]);
      this.datos.set(productos.map(p=>({...p,descripcion:p.descripcion??'',icono:iconos[p.categoria]??'construction'})));
      this.cats.set(categorias.map(c=>c.nombre));this.tiendas.set(tiendas);this.sucursales.set(sucursales);
    }catch{this.error.set('No se pudo cargar el catálogo. Verifica la conexión con la API.');}
    finally{this.cargando.set(false);}
  }
  obtener(id:number):Producto|undefined{return this.productos.find(p=>p.id===id);}
  mejorPrecio(p:Producto):number{return p.ofertas.length?Math.min(...p.ofertas.map(o=>o.precio)):0;}
}
