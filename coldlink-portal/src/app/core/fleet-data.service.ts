import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Alarm, FleetUnit, Site } from './models';

const UNIT_FIXTURES: FleetUnit[] = [
  { id: 'CL-3101', name: 'Northstar 01', site: 'Tacoma Hub', region: 'Northwest', temperature: -18.3, setpoint: -18, status: 'Healthy', lastSeen: '2 min ago', firmware: '4.12.7' },
  { id: 'CL-3102', name: 'Northstar 02', site: 'Tacoma Hub', region: 'Northwest', temperature: -17.7, setpoint: -18, status: 'Healthy', lastSeen: '3 min ago', firmware: '4.12.7' },
  { id: 'CL-3103', name: 'Northstar 03', site: 'Boise Crossdock', region: 'Northwest', temperature: -13.3, setpoint: -18, status: 'Alarm', lastSeen: '1 min ago', firmware: '4.11.9' },
  { id: 'CL-3104', name: 'Cascade 01', site: 'Portland Depot', region: 'Northwest', temperature: 2.1, setpoint: 2, status: 'Healthy', lastSeen: '5 min ago', firmware: '4.12.7' },
  { id: 'CL-3105', name: 'Cascade 02', site: 'Portland Depot', region: 'Northwest', temperature: 2.8, setpoint: 2, status: 'Watch', lastSeen: '9 min ago', firmware: '4.10.3' },
  { id: 'CL-3106', name: 'Summit 01', site: 'Spokane Yard', region: 'Northwest', temperature: -18.1, setpoint: -18, status: 'Healthy', lastSeen: '4 min ago', firmware: '4.12.7' },
  { id: 'CL-3107', name: 'Summit 02', site: 'Spokane Yard', region: 'Northwest', temperature: -17.9, setpoint: -18, status: 'Healthy', lastSeen: '6 min ago', firmware: '4.12.7' },
  { id: 'CL-3108', name: 'Summit 03', site: 'Spokane Yard', region: 'Northwest', temperature: -18.4, setpoint: -18, status: 'Healthy', lastSeen: '8 min ago', firmware: '4.12.7' }
];

const ALARM_FIXTURES: Alarm[] = [
  { id: 'AL-2048', unitId: 'CL-3103', severity: 'High', title: 'Temperature outside safe band', opened: 'Today, 09:18', acknowledged: false },
  { id: 'AL-2047', unitId: 'CL-3105', severity: 'Medium', title: 'Telemetry heartbeat delayed', opened: 'Today, 08:42', acknowledged: true },
  { id: 'AL-2046', unitId: 'CL-3103', severity: 'Low', title: 'Firmware update available', opened: 'Yesterday, 16:10', acknowledged: true }
];

const SITE_FIXTURES: Site[] = [
  { id: 'TAC', name: 'Tacoma Hub', city: 'Tacoma, WA', units: 24, owner: 'Maya Chen', status: 'Online' },
  { id: 'PDX', name: 'Portland Depot', city: 'Portland, OR', units: 18, owner: 'Marcus Bell', status: 'Degraded' },
  { id: 'BOI', name: 'Boise Crossdock', city: 'Boise, ID', units: 12, owner: 'Priya Nair', status: 'Online' },
  { id: 'GEG', name: 'Spokane Yard', city: 'Spokane, WA', units: 16, owner: 'Eli Stone', status: 'Online' }
];

@Injectable({ providedIn: 'root' })
export class FleetDataService {
  private sites = SITE_FIXTURES.map(site => ({ ...site }));
  private nextSiteId = 1;
  getUnits(): Observable<FleetUnit[]> {
    return of(UNIT_FIXTURES.map(unit => ({ ...unit }))).pipe(delay(120));
  }

  getUnit(id: string): Observable<FleetUnit | undefined> {
    return this.getUnits().pipe(map(units => units.find(unit => unit.id === id)));
  }

  getAlarms(): Observable<Alarm[]> {
    return of(ALARM_FIXTURES.map(alarm => ({ ...alarm }))).pipe(delay(80));
  }

  getSites(): Observable<Site[]> {
    return of(this.sites.map(site => ({ ...site }))).pipe(delay(80));
  }

  saveSite(site: Site): Observable<Site[]> {
    if (site.id) {
      this.sites = this.sites.map(item => item.id === site.id ? { ...site } : item);
    } else {
      this.sites = [...this.sites, { ...site, id: `SITE-${this.nextSiteId++}` }];
    }
    return this.getSites();
  }
}
