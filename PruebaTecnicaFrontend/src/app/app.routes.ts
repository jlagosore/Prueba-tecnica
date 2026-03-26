import { Routes } from '@angular/router';
import { UsuariosComponent } from './components/usuarios/usuarios';
import { RolesComponent } from './components/roles/roles';
import { VariablesComponent } from './components/variables/variables';

export const routes: Routes = [
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'roles', component: RolesComponent },
  { path: 'variables', component: VariablesComponent },
  { path: '', redirectTo: '/usuarios', pathMatch: 'full' }
];