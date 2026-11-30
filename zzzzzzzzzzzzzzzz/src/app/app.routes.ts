
import { Routes } from '@angular/router';
import { AccesoDenegadoComponent } from './core/pages/acceso-denegado/acceso-denegado';
import { Login } from './core/pages/login/login';
import { Inicio } from './core/pages/inicio/inicio';
import { authGuard } from './core/guards/auth-guard';
import { Administracion } from './core/pages/administracion/administracion';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [

  {
    path: 'mascotas',
    loadComponent: () => import(
      './feactures/mascotas/pages/mascotas-list/mascotas-list'
    ).then(m => m.MascotasList)
  },

  {
    path: 'propietarios',
    loadComponent: () => import(
      './feactures/propietarios/pages/propietarios-list/propietarios-list'
    ).then(p => p.PropietariosList)
  },

  {
    path: 'veterinarios',
    loadComponent: () => import(
      './feactures/veterinarios/pages/veterianarios-list/veterianarios-list'
    ).then(v => v.VeterinariosList)
  },

  {
    path: 'usuarios',
    loadComponent: () => import(
      './feactures/usuarios/pages/usuarios-list/usuarios-list'
    ).then(u => u.UsuariosList)
  },

   {
  path: 'consultas/nueva',
  loadComponent: () => import(
    './feactures/consultas/pages/consulta-form/consulta-form'
  ).then(c => c.ConsultaForm)
},

  {
    path: 'consultas',
    loadComponent: () => import(
      './feactures/consultas/pages/consultas-list/consultas-list'
    ).then(c => c.ConsultasList)
  },

  // LOGIN
  {
    path: 'login',
    component: Login
  },

  // INICIO: USUARIOS AUTENTICADOS
  {
    path: 'inicio',
    component: Inicio,
    canActivate: [authGuard]
  },

  // ADMINISTRACIÓN: SOLO ADMINISTRADOR
  {
    path: 'administracion',
    component: Administracion,

    canActivate: [
      authGuard,
      roleGuard
    ],

    data: {
      roles: ['Administrador']
    }

  },

  // ACCESO DENEGADO
  {
    path: 'acceso-denegado',
    component: AccesoDenegadoComponent
  },

  // RUTA INICIAL
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // RUTA NO ENCONTRADA
  {
    path: '**',
    redirectTo: 'login'
  },

  {
    path: '',
    redirectTo: 'mascotas',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'mascotas'
  }

];
