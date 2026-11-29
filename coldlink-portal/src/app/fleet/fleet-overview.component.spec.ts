import { fakeAsync, tick } from '@angular/core/testing';
import { FleetDataService } from '../core/fleet-data.service';
import { FleetOverviewComponent } from './fleet-overview.component';
import { FleetSummaryComponent } from './fleet-summary.component';

describe('Fleet overview', () => {
  it('loads telemetry and filters by operating site', fakeAsync(() => {
    const overview = new FleetOverviewComponent(new FleetDataService());
    overview.ngOnInit();
    tick(120);
    expect(overview.visibleUnits.length).toBe(8);
    overview.site = 'Boise Crossdock';
    expect(overview.visibleUnits.map(unit => unit.id)).toEqual(['CL-3103']);
    overview.ngOnDestroy();
  }));

  it('summarizes the alarm state when units change', fakeAsync(() => {
    const summary = new FleetSummaryComponent();
    new FleetDataService().getUnits().subscribe(units => summary.units = units);
    tick(120);
    summary.ngOnChanges();
    expect(summary.alarms).toBe(1);
    expect(summary.healthy).toBe(6);
  }));
});
