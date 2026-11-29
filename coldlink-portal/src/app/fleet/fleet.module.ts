import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { FleetOverviewComponent } from './fleet-overview.component';
import { FleetFilterComponent } from './fleet-filter.component';
import { FleetSummaryComponent } from './fleet-summary.component';
import { TempChartComponent } from './temp-chart.component';
import { UnitDetailComponent } from './unit-detail.component';
import { UnitRowComponent } from './unit-row.component';
import { UnitResolver } from '../core/unit.resolver';

const routes: Routes = [
  { path: '', component: FleetOverviewComponent },
  { path: 'unit/:id', component: UnitDetailComponent, resolve: { unit: UnitResolver } }
];

@NgModule({
  declarations: [FleetOverviewComponent, FleetFilterComponent, FleetSummaryComponent, TempChartComponent, UnitDetailComponent, UnitRowComponent],
  imports: [CommonModule, SharedModule, RouterModule.forChild(routes)]
})
export class FleetModule {}
