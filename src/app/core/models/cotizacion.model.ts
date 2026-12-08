export interface LineaCotizacion {
  productoId: number;
  idSucursal: number;
  nombre: string;
  ferreteria: string;
  precio: number;
  cantidad: number;
}
export interface Cotizacion {
  id: string;
  fecha: string;
  lineas: LineaCotizacion[];
  total: number;
}
