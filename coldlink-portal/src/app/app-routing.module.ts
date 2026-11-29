import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/auth.guard';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'fleet' },
  { path: 'login', loadChildren: () => import('./auth/auth.module').then(module => module.AuthModule) },
  {
    path: 'fleet',
    canActivate: [AuthGuard],
    loadChildren: () => import('./fleet/fleet.module').then(module => module.FleetModule)
  },
  {
    path: 'operations',
    canActivate: [AuthGuard],
    loadChildren: () => import('./operations/operations.module').then(module => module.OperationsModule)
  },
  {
    path: 'settings',
    canActivate: [AuthGuard],
    loadChildren: () => import('./settings/settings.module').then(module => module.SettingsModule)
  },
  { path: '**', redirectTo: 'fleet' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
