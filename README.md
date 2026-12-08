# CotizaGo Web

Aplicación Angular 21 para comparar precios de materiales y herramientas de ferretería.

## Instalación
Requisitos: Node.js compatible con Angular 21, npm y backend CotizaGo API en ejecución.

```powershell
git checkout feature/frontend-mvp
npm ci
npm start
```

Abrir http://localhost:4200. La API de desarrollo está configurada en https://localhost:7084/api. Para compilar: `npm run build`.

## Arquitectura
- core: modelos, servicios HTTP, autenticación y guards.
- features: inicio, autenticación, productos, comparación, ferreterías, mapas, cotizaciones y administración.
- Angular Material, Tailwind CSS y estilos de componentes.
- Signals para estado reactivo; JWT en sessionStorage e interceptor HTTP.

## Flujo
Registro o inicio de sesión → catálogo → comparación → selección de sucursal y cantidad → cotización persistida por la API → historial.
El administrador dispone de un formulario para crear o actualizar registros por ID.

## Mapa
OpenStreetMap embebido, geolocalización con permiso del navegador, distancia en línea recta y enlaces de rutas a Google Maps. Requiere coordenadas registradas para cada sucursal.

## Limitaciones
Datos de demostración ficticios; administración básica sin eliminación de catálogo; no hay cálculo de rutas interno ni comparación ponderada implementada. El historial administrativo corresponde a la cuenta actual. No se incluyen credenciales. Validar compilación y flujos antes de entregar.
