import 'zone.js';
import '@angular/compiler';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

interface Unit {
  id: string;
  site: string;
  temperature: number;
  setpoint: number;
  nextDefrost: string;
  status: string;
}

interface PolicyCase {
  id: string;
  label: string;
  result: string;
}

async function read<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

@Component({
  selector: 'coldlink-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="topbar">
      <div class="identity"><span class="glyph" aria-hidden="true">✳</span><div>Arctis ColdLink<small>FLEET OPERATIONS</small></div></div>
      <span class="mode"><i></i> Read-only simulator</span>
    </header>
    <main>
      <div class="intro">
        <div><p class="eyebrow">OPERATIONS / FLEET</p><h1>Refrigeration overview</h1>
          <p class="subtitle">Temperatures, setpoints and defrost schedules across the Northwest network.</p></div>
        <div *ngIf="snapshotAt" class="updated"><span>TELEMETRY SNAPSHOT</span>{{ snapshotAt | date:'MMM d, y · HH:mm':'UTC' }} UTC</div>
      </div>
      <p *ngIf="error" role="alert">Fleet data is unavailable. Refresh to try again.</p>
      <p *ngIf="!units.length && !error" role="status">Loading fleet data…</p>
      <ng-container *ngIf="units.length">
        <div class="stats">
          <article><span>MONITORED UNITS</span><strong>{{ units.length }}</strong><p>Across {{ sites.length }} operating sites</p></article>
          <article><span>IN RANGE</span><strong>{{ units.length - excursions }}</strong><p>Within setpoint tolerance</p></article>
          <article class="attention"><span>TEMPERATURE EXCURSIONS</span><strong>{{ excursions }}</strong><p>Requires operator review</p></article>
          <article><span>DEFROST QUEUED</span><strong>{{ queued }}</strong><p>Confirmed defrost windows</p></article>
        </div>
        <div class="workarea">
          <section class="panel">
            <div class="panel-head"><div><h2>Fleet units</h2><p>{{ filteredUnits.length }} units visible</p></div>
              <label>Site <select (change)="site = $any($event.target).value"><option value="">All sites</option>
                <option *ngFor="let item of sites" [value]="item">{{ item }}</option></select></label></div>
            <div class="table-scroll"><table>
              <caption class="sr-only">Unit telemetry and next defrost windows</caption>
              <thead><tr><th scope="col">Unit</th><th scope="col">Site</th><th scope="col">Current</th><th scope="col">Setpoint</th><th scope="col">Next defrost</th><th scope="col">Status</th></tr></thead>
              <tbody><tr *ngFor="let unit of filteredUnits">
                <th scope="row">{{ unit.id }}</th><td>{{ unit.site }}</td>
                <td [class.warn]="unit.status === 'Excursion'">{{ unit.temperature | number:'1.1-1' }} °C</td>
                <td>{{ unit.setpoint | number:'1.1-1' }} °C</td><td>{{ unit.nextDefrost }}</td>
                <td><span class="badge" [class.warn]="unit.status === 'Excursion'" [class.queued]="unit.status === 'Defrost scheduled'">{{ unit.status }}</span></td>
              </tr></tbody>
            </table></div>
          </section>
          <aside class="panel policy">
            <p class="eyebrow">SAFETY CONTROLS</p><h2>Command policy</h2>
            <p>Review the expected decision for a fixed scenario. No command is issued.</p>
            <div class="case-list" aria-label="Policy scenarios">
              <button *ngFor="let item of cases" type="button" [attr.aria-pressed]="selected?.id === item.id" (click)="selected = item">{{ item.label }}</button>
            </div>
            <div class="decision" aria-live="polite" *ngIf="selected"><span>POLICY DECISION</span><strong>{{ selected.result }}</strong></div>
            <p class="fineprint">This console is not connected to physical equipment.</p>
          </aside>
        </div>
      </ng-container>
    </main>
  `
})
class FleetOverview implements OnInit {
  units: Unit[] = [];
  cases: PolicyCase[] = [];
  sites: string[] = [];
  site = '';
  snapshotAt = '';
  error = false;
  selected?: PolicyCase;

  get excursions(): number { return this.units.filter(unit => unit.status === 'Excursion').length; }
  get queued(): number { return this.units.filter(unit => unit.status === 'Defrost scheduled').length; }
  get filteredUnits(): Unit[] { return this.units.filter(unit => !this.site || unit.site === this.site); }

  async ngOnInit(): Promise<void> {
    try {
      const [fleet, cases] = await Promise.all([
        read<{ units: Unit[]; sites: string[]; snapshotAt: string }>('/api/fleet'),
        read<PolicyCase[]>('/api/policy-cases')
      ]);
      this.units = fleet.units;
      this.sites = fleet.sites;
      this.snapshotAt = fleet.snapshotAt;
      this.cases = cases;
      this.selected = cases[0];
    } catch {
      this.error = true;
    }
  }
}

bootstrapApplication(FleetOverview);
