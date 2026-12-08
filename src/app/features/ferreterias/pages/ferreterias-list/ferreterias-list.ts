import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CatalogoService } from '../../../../core/services/catalogo.service';
@Component({selector:'app-ferreterias-list',imports:[RouterLink,DecimalPipe],templateUrl:'./ferreterias-list.html',styleUrl:'./ferreterias-list.css'})
export class FerreteriasList {
  readonly catalogo = inject(CatalogoService);
  get ferreterias(){return this.catalogo.tiendas().map(f=>({nombre:f.nombre,productos:this.catalogo.productos.flatMap(p=>p.ofertas.filter(o=>o.ferreteria===f.nombre).map(o=>({id:p.id,nombre:p.nombre,precio:o.precio})))}));}
}
