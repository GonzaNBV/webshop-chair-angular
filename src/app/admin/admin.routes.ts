import { Routes } from '@angular/router';
import { PanelAdminComponent } from './pages/panel-admin/panel-admin.component';
import { AdminListadoProductosComponent } from './pages/admin-listado-productos/admin-listado-productos.component';
import { AdminCrearProductoComponent } from './pages/admin-crear-producto/admin-crear-producto.component';
import { AdminEditarProductoComponent } from './pages/admin-editar-producto/admin-editar-producto.component';

export const ADMIN_ROUTES: Routes = [
  { path: 'dashboard', component: PanelAdminComponent },
  { path: 'productos', component: AdminListadoProductosComponent },
  { path: 'crear-producto', component: AdminCrearProductoComponent },
  { path: 'editar-producto/:id', component: AdminEditarProductoComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];