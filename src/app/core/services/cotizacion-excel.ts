import { LineaCotizacion } from '../models/cotizacion.model';
export async function exportarCotizacion(lineas:LineaCotizacion[],id?:string):Promise<void>{
    if(!lineas.length)return;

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
      for(const l of lineas){const row=hoja.addRow([l.nombre,l.ferreteria,l.cantidad,l.precio]);row.getCell(5).value={formula:'C'+row.number+'*D'+row.number,result:l.cantidad*l.precio};}
      const total=hoja.addRow(['TOTAL','','','',{formula:'SUM(E4:E'+(hoja.rowCount)+')',result:lineas.reduce((s,l)=>s+l.precio*l.cantidad,0)}]);total.font={bold:true};
      [36,30,14,20,20].forEach((w,i)=>hoja.getColumn(i+1).width=w);
      hoja.getColumn(4).numFmt='"RD$" #,##0.00';hoja.getColumn(5).numFmt='"RD$" #,##0.00';
      const buffer=await libro.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
      const a=document.createElement('a');a.href=url;a.download='CotizaGo-Cotizacion-'+(id?id+'-':'')+new Date().toISOString().slice(0,10)+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);

  }
