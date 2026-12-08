import { Injectable, computed, signal } from '@angular/core';
import { UsuarioSesion } from '../models/auth.model';
@Injectable({providedIn:'root'})
export class AuthService {
  private readonly clave='cotizago_demo_sesion';
  private readonly estado=signal<UsuarioSesion|null>(this.leer());
  readonly usuario=this.estado.asReadonly();
  readonly autenticado=computed(()=>this.usuario()!==null);
  readonly administrador=computed(()=>this.usuario()?.rol==='Administrador');
  private leer():UsuarioSesion|null {
    try {return JSON.parse(sessionStorage.getItem(this.clave) ?? 'null');}catch{return null;}
  }
  private iniciar(u:UsuarioSesion):void {sessionStorage.setItem(this.clave,JSON.stringify(u));this.estado.set(u);}
  login(correo:string,password:string):boolean {
    const email=correo.trim().toLowerCase();
    const cuentas:UsuarioSesion[]=[
      {nombre:'Administrador',correo:'admin@cotizago.com',rol:'Administrador'},
      {nombre:'Cliente demo',correo:'cliente@cotizago.com',rol:'Cliente'},
      {nombre:'Ferretería demo',correo:'ferreteria@cotizago.com',rol:'Ferreteria'}
    ];
    const u=cuentas.find(x=>x.correo===email);
    if(!u || password!=='123')return false;
    this.iniciar(u);return true;
  }
  registrarDemo(nombre:string,correo:string):boolean {
    const email=correo.trim().toLowerCase();
    if(!nombre.trim() || ['admin@cotizago.com','cliente@cotizago.com','ferreteria@cotizago.com'].includes(email))return false;
    this.iniciar({nombre:nombre.trim(),correo:email,rol:'Cliente'});return true;
  }
  logout():void {sessionStorage.removeItem(this.clave);this.estado.set(null);}
}
