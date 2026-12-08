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
  constructor(){this.seleccionar(Number(inject(ActivatedRoute).snapshot.queryParamMap.get('producto')) || 0);}
  seleccionar(id:number):void {this.productoId.set(id);this.ferreteria.set(this.ofertas()[0]?.idSucursal ?? 0);}
  agregar():void {
    this.error.set('');
    const p=this.producto(), o=this.ofertas().find(x=>x.idSucursal===this.ferreteria()), c=this.cantidad();
    if(!p || !o || c===null || !Number.isSafeInteger(c) || c<1 || c>100000){this.error.set('Selecciona un producto, una oferta y una cantidad entera entre 1 y 100000.');return;}
    if(this.lineas().length>=100){this.error.set('Máximo 100 partidas.');return;}
    this.lineas.update(ls=>[...ls,{productoId:p.id,idSucursal:o.idSucursal,nombre:p.nombre,ferreteria:o.ferreteria,precio:o.precio,cantidad:c}]);
    this.cantidad.set(1);
  }
  async exportarExcel():Promise<void>{
    if(!this.lineas().length)return;
    try{
      const ExcelJS=await import('exceljs');
      const libro=new ExcelJS.Workbook();
      const hoja=libro.addWorksheet('Cotización');
      hoja.mergeCells('A1:E1');hoja.getCell('A1').value='COTIZAGO | COTIZACIÓN';
      hoja.getCell('A1').font={bold:true,size:18,color:{argb:'FFFFFFFF'}};
      hoja.getCell('A1').fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF173B33'}};
      hoja.addRow(['Fecha',new Date().toLocaleDateString('es-DO')]);
      hoja.addRow(['Producto','Ferretería','Cantidad','Precio unitario','Subtotal']);
      hoja.getRow(3).font={bold:true,color:{argb:'FFFFFFFF'}};
      hoja.getRow(3).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF168063'}};
      for(const l of this.lineas()){const row=hoja.addRow([l.nombre,l.ferreteria,l.cantidad,l.precio]);row.getCell(5).value={formula:'C'+row.number+'*D'+row.number,result:l.cantidad*l.precio};}
      const total=hoja.addRow(['TOTAL','','','',{formula:'SUM(E4:E'+(hoja.rowCount)+')',result:this.total()}]);total.font={bold:true};
      [36,30,14,20,20].forEach((w,i)=>hoja.getColumn(i+1).width=w);
      hoja.getColumn(4).numFmt='"RD$" #,##0.00';hoja.getColumn(5).numFmt='"RD$" #,##0.00';
      const buffer=await libro.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
      const a=document.createElement('a');a.href=url;a.download='CotizaGo-Cotizacion-'+new Date().toISOString().slice(0,10)+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{this.error.set('No se pudo generar el Excel.');}
  }
  quitar(i:number):void {this.lineas.update(ls=>ls.filter((_,j)=>i!==j));}
  async guardar():Promise<void> {
    if(!this.lineas().length||this.guardando())return;
    this.guardando.set(true);this.error.set('');
    try {await this.servicio.guardar(this.lineas());this.router.navigateByUrl('/cotizaciones');}
    catch {this.error.set('No se pudo guardar la cotización en la API.');}finally{this.guardando.set(false);}
  }
}
