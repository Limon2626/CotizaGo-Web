import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UsuarioSesion } from '../models/auth.model';
interface Sesion { token:string; usuario:UsuarioSesion; expira:string; }
@Injectable({providedIn:'root'})
export class AuthService {
  private readonly http=inject(HttpClient);
  private readonly clave='cotizago_sesion';
  private readonly estado=signal<Sesion|null>(this.leer());
  readonly usuario=computed(()=>this.estado()?.usuario??null);
  readonly autenticado=computed(()=>this.usuario()!==null);
  readonly administrador=computed(()=>this.usuario()?.rol==='Administrador');
  private leer():Sesion|null {try {const s=JSON.parse(sessionStorage.getItem(this.clave)??'null') as Sesion|null;return s && Date.parse(s.expira)>Date.now()?s:null;}catch{return null;}}
  token():string|null {const s=this.estado();return s && Date.parse(s.expira)>Date.now()?s.token:null;}
  private iniciar(s:Sesion):void {sessionStorage.setItem(this.clave,JSON.stringify(s));this.estado.set(s);}
  async login(correo:string,password:string):Promise<boolean> {try {this.iniciar(await firstValueFrom(this.http.post<Sesion>(environment.apiUrl+'/auth/login',{correo,password})));return true;}catch{return false;}}
  async registrar(nombre:string,apellido:string,correo:string,password:string,telefono:string):Promise<boolean> {try {this.iniciar(await firstValueFrom(this.http.post<Sesion>(environment.apiUrl+'/auth/register',{nombre,apellido,correo,password,telefono})));return true;}catch{return false;}}
  logout():void {sessionStorage.removeItem(this.clave);this.estado.set(null);}
}
