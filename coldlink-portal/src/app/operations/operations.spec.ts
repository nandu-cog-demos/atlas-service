import { fakeAsync, tick } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { FleetDataService } from '../core/fleet-data.service';
import { AlarmsComponent } from './alarms.component';
import { SiteManagementComponent } from './site-management.component';

describe('Operations', () => {
  it('removes an acknowledged alarm from the open view', fakeAsync(() => {
    const alarms = new AlarmsComponent(new FleetDataService());
    alarms.ngOnInit();
    tick(80);
    alarms.filter = 'open';
    expect(alarms.visible.length).toBe(1);
    alarms.acknowledge(alarms.visible[0]);
    expect(alarms.visible.length).toBe(0);
    alarms.ngOnDestroy();
  }));

  it('saves an edited site in memory', fakeAsync(() => {
    const sites = new SiteManagementComponent(new FleetDataService(), new FormBuilder());
    sites.ngOnInit();
    tick(80);
    sites.edit(sites.sites[0]);
    sites.form.patchValue({ owner: 'Lena Martin' });
    sites.save();
    tick(80);
    expect(sites.sites[0].owner).toBe('Lena Martin');
    expect(sites.editing).toBeFalse();
    sites.ngOnDestroy();
  }));
});
