import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppHeaderComponent } from './app-header.component';
import { EmptyStateComponent } from './empty-state.component';
import { MetricTileComponent } from './metric-tile.component';
import { SidebarComponent } from './sidebar.component';
import { StatusPillComponent } from './status-pill.component';

@NgModule({
  declarations: [AppHeaderComponent, EmptyStateComponent, MetricTileComponent, SidebarComponent, StatusPillComponent],
  imports: [CommonModule, RouterModule],
  exports: [AppHeaderComponent, EmptyStateComponent, MetricTileComponent, SidebarComponent, StatusPillComponent]
})
export class SharedModule {}
