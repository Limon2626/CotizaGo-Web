import { Injectable, signal, inject, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { Cotizacion, LineaCotizacion } from '../models/cotizacion.model';
interface ApiCotizacion {id:number;fecha:string;total:number;partidas:{idProducto:number;idSucursal:number;nombre:string;ferreteria:string;cantidad:number;precioUnitario:number}[];}
@Injectable({providedIn:'root'})
export class CotizacionService {
 private http=inject(HttpClient);
 private auth=inject(AuthService);
 private datos=signal<Cotizacion[]>([]);
 readonly cotizaciones=this.datos.asReadonly();
 readonly error=signal('');
 readonly cargando=signal(false);
 private version=0;
 private url=environment.apiUrl+'/cotizaciones';
 constructor(){effect(()=>{const u=this.auth.usuario();this.version++;this.datos.set([]);this.error.set('');if(u)void this.cargar();});}
 private map(c:ApiCotizacion):Cotizacion{return {id:String(c.id),fecha:c.fecha,total:c.total,lineas:c.partidas.map(p=>({productoId:p.idProducto,idSucursal:p.idSucursal,nombre:p.nombre,ferreteria:p.ferreteria,cantidad:p.cantidad,precio:p.precioUnitario}))};}
 async cargar():Promise<void>{const v=++this.version;this.cargando.set(true);this.error.set('');try{const r=await firstValueFrom(this.http.get<ApiCotizacion[]>(this.url));if(v===this.version)this.datos.set(r.map(c=>this.map(c)));}catch{if(v===this.version)this.error.set('No se pudo consultar el historial.');}finally{if(v===this.version)this.cargando.set(false);}}
 async guardar(lineas:LineaCotizacion[],id?:string):Promise<void>{const token=this.auth.token();const body={partidas:lineas.map(l=>({idProducto:l.productoId,idSucursal:l.idSucursal,cantidad:l.cantidad}))};const r=await firstValueFrom(id?this.http.put<ApiCotizacion>(this.url+'/'+encodeURIComponent(id),body):this.http.post<ApiCotizacion>(this.url,body));if(token===this.auth.token()){this.datos.update(ls=>[this.map(r),...ls.filter(c=>c.id!==String(r.id))]);await this.cargar();}}
 async eliminar(id:string):Promise<void>{const token=this.auth.token();await firstValueFrom(this.http.delete(this.url+'/'+encodeURIComponent(id)));if(token===this.auth.token()){this.datos.update(ls=>ls.filter(c=>c.id!==id));await this.cargar();}}
}
