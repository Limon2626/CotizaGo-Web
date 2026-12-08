export interface Oferta {
  idSucursal: number;
  sucursal: string;
  ferreteria: string;
  precio: number;
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  icono: string;
  ofertas: readonly Oferta[];
}
