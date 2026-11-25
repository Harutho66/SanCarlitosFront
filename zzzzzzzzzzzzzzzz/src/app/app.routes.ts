
import { Routes } from '@angular/router';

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
