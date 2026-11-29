import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { AlarmRowComponent } from './alarm-row.component';
import { AlarmsComponent } from './alarms.component';
import { CommandHistoryComponent } from './command-history.component';
import { SiteManagementComponent } from './site-management.component';
import { SiteRowComponent } from './site-row.component';

const routes: Routes = [
  { path: 'alarms', component: AlarmsComponent },
  { path: 'sites', component: SiteManagementComponent },
  { path: '', pathMatch: 'full', redirectTo: 'alarms' }
];

@NgModule({
  declarations: [AlarmsComponent, AlarmRowComponent, SiteManagementComponent, SiteRowComponent, CommandHistoryComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SharedModule, RouterModule.forChild(routes)]
})
export class OperationsModule {}
