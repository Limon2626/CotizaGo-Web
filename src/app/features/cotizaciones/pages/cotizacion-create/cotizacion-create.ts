import { exportarCotizacion } from '../../../../core/services/cotizacion-excel';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import { CotizacionService } from '../../../../core/services/cotizacion.service';
import { LineaCotizacion } from '../../../../core/models/cotizacion.model';
@Component({selector:'app-cotizacion-create',imports:[FormsModule,RouterLink,DecimalPipe],templateUrl:'./cotizacion-create.html',styleUrl:'./cotizacion-create.css'})
export class CotizacionCreate {
  readonly catalogo = inject(CatalogoService);
  private readonly servicio = inject(CotizacionService);
  private readonly router = inject(Router);
  readonly productoId = signal(0);
  readonly ferreteria = signal(0);
  readonly guardando=signal(false);
  readonly cantidad = signal<number | null>(1);
  readonly lineas = signal<LineaCotizacion[]>([]);
  readonly error = signal('');
  readonly producto = computed(() => this.catalogo.obtener(this.productoId()));
  readonly ofertas = computed(() => [...(this.producto()?.ofertas ?? [])].sort((a,b)=>a.precio-b.precio));
  readonly total = computed(() => this.lineas().reduce((s,l)=>s+l.precio*l.cantidad,0));
  readonly edicion=inject(ActivatedRoute).snapshot.queryParamMap.get('editar')??'';
  constructor(){this.seleccionar(Number(inject(ActivatedRoute).snapshot.queryParamMap.get('producto')) || 0);if(this.edicion)void this.cargarEdicion();}
  async cargarEdicion():Promise<void>{await this.servicio.cargar();const c=this.servicio.cotizaciones().find(c=>c.id===this.edicion);if(c)this.lineas.set(c.lineas.map(l=>({...l})));else this.error.set('No se encontró la cotización.');}
  seleccionar(id:number):void {this.productoId.set(id);this.ferreteria.set(this.ofertas()[0]?.idSucursal ?? 0);}
  agregar():void {
    this.error.set('');
    const p=this.producto(), o=this.ofertas().find(x=>x.idSucursal===this.ferreteria()), c=this.cantidad();
    if(!p || !o || c===null || !Number.isSafeInteger(c) || c<1 || c>100000){this.error.set('Selecciona un producto, una oferta y una cantidad entera entre 1 y 100000.');return;}
    if(this.lineas().length>=100){this.error.set('Máximo 100 partidas.');return;}
    this.lineas.update(ls=>[...ls,{productoId:p.id,idSucursal:o.idSucursal,nombre:p.nombre,ferreteria:o.ferreteria,precio:o.precio,cantidad:c}]);
    this.cantidad.set(1);
  }
  async exportarExcel():Promise<void>{try{await exportarCotizacion(this.lineas(),this.edicion||undefined);}catch{this.error.set('No se pudo generar el Excel.');}}
  quitar(i:number):void {this.lineas.update(ls=>ls.filter((_,j)=>i!==j));}
  async guardar():Promise<void> {
    if(!this.lineas().length||this.guardando())return;
    this.guardando.set(true);this.error.set('');
    try {await this.servicio.guardar(this.lineas(),this.edicion||undefined);this.router.navigateByUrl('/cotizaciones');}
    catch {this.error.set('No se pudo guardar la cotización en la API.');}finally{this.guardando.set(false);}
  }
}
