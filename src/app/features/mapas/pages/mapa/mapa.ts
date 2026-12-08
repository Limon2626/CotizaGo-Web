import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { CatalogoService, Sucursal } from '../../../../core/services/catalogo.service';
@Component({selector:'app-mapa',imports:[RouterLink],templateUrl:'./mapa.html',styleUrl:'./mapa.css'})
export class Mapa {
 readonly catalogo=inject(CatalogoService);
 private sanitizer=inject(DomSanitizer);
 readonly ubicacion=signal<{lat:number;lon:number}|null>(null);
 readonly mensaje=signal('');
 readonly seleccion=signal<Sucursal|null>(null);
 readonly sucursales=computed(()=>this.catalogo.sucursales().map(s=>({...s,tienda:this.catalogo.tiendas().find(t=>t.id===s.idFerreteria)?.nombre??'Ferretería'})));
 valida(s:Sucursal):boolean{return s.latitud!==null&&s.longitud!==null&&Number.isFinite(s.latitud)&&Number.isFinite(s.longitud)&&Math.abs(s.latitud)<=90&&Math.abs(s.longitud)<=180;}
 readonly mapa=computed(()=>{const s=this.seleccion(),u=this.ubicacion();const lat=s&&this.valida(s)?s.latitud!:u?.lat??18.4861;const lon=s&&this.valida(s)?s.longitud!:u?.lon??-69.9312;const d=.025;return this.sanitizer.bypassSecurityTrustResourceUrl('https://www.openstreetmap.org/export/embed.html?bbox='+[Math.max(-180,lon-d),Math.max(-85,lat-d),Math.min(180,lon+d),Math.min(85,lat+d)].join('%2C')+'&layer=mapnik'+(s&&this.valida(s)||u?'&marker='+lat+'%2C'+lon:''));});
 localizar():void{if(!navigator.geolocation){this.mensaje.set('Geolocalización no disponible.');return;}this.mensaje.set('Buscando ubicación...');navigator.geolocation.getCurrentPosition(p=>{this.ubicacion.set({lat:p.coords.latitude,lon:p.coords.longitude});this.seleccion.set(null);this.mensaje.set('Ubicación obtenida.');},()=>this.mensaje.set('No se pudo obtener la ubicación. Revisa los permisos.'),{timeout:10000});}
 ruta(s:Sucursal):string{const u=this.ubicacion();return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(s.latitud+','+s.longitud)+(u?'&origin='+encodeURIComponent(u.lat+','+u.lon):'')+'&travelmode=driving';}
 distancia(s:Sucursal):number|null{const u=this.ubicacion();if(!u||!this.valida(s))return null;const r=Math.PI/180,a=Math.sin((s.latitud!-u.lat)*r/2)**2+Math.cos(u.lat*r)*Math.cos(s.latitud!*r)*Math.sin((s.longitud!-u.lon)*r/2)**2;return Math.round(6371*2*Math.asin(Math.sqrt(Math.min(1,a)))*10)/10;}
}
