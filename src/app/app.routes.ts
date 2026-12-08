import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
    title: 'Iniciar sesión | CotizaGo',
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/pages/register/register').then((m) => m.Register),
    title: 'Crear cuenta | CotizaGo',
  },
  { path: 'registro', redirectTo: 'register', pathMatch: 'full' },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
        title: 'Inicio | CotizaGo',
      },
      {
        path: 'productos',
        loadComponent: () => import('./features/productos/pages/productos-list/productos-list').then((m) => m.ProductosList),
        title: 'Productos | CotizaGo',
      },
      {
        path: 'productos/:id',
        loadComponent: () => import('./features/productos/pages/producto-detail/producto-detail').then((m) => m.ProductoDetail),
        title: 'Detalle de producto | CotizaGo',
      },
      {
        path: 'comparacion',
        loadComponent: () => import('./features/comparacion/pages/comparacion/comparacion').then((m) => m.Comparacion),
        title: 'Comparar precios | CotizaGo',
      },
      {
        path: 'ferreterias',
        loadComponent: () => import('./features/ferreterias/pages/ferreterias-list/ferreterias-list').then((m) => m.FerreteriasList),
        title: 'Ferreterías | CotizaGo',
      },
      {
        path: 'cotizaciones/nueva',
        canActivate: [authGuard],
        loadComponent: () => import('./features/cotizaciones/pages/cotizacion-create/cotizacion-create').then((m) => m.CotizacionCreate),
        title: 'Nueva cotización | CotizaGo',
      },
      {
        path: 'cotizaciones',
        canActivate: [authGuard],
        loadComponent: () => import('./features/cotizaciones/pages/cotizaciones-list/cotizaciones-list').then((m) => m.CotizacionesList),
        title: 'Cotizaciones | CotizaGo',
      },
      {
        path: 'mapa',
        loadComponent: () => import('./features/mapas/pages/mapa/mapa').then((m) => m.Mapa),
        title: 'Mapa | CotizaGo',
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/administracion/pages/dashboard/dashboard').then((m) => m.Dashboard),
        title: 'Administración | CotizaGo',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
