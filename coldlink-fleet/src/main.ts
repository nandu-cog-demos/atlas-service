import 'zone.js';
import '@angular/compiler';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { bootstrapApplication, DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Unit {
  id: string;
  site: string;
  temperature: number;
  setpoint: number;
  nextDefrost: string;
  status: string;
  notes: string;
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
      <span class="mode"><i></i> Northwest network</span>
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
              <tbody><tr *ngFor="let unit of filteredUnits" (click)="open(unit)" [class.selected]="detail?.id === unit.id">
                <th scope="row">{{ unit.id }}</th><td>{{ unit.site }}</td>
                <td [class.warn]="unit.status === 'Excursion'">{{ unit.temperature | number:'1.1-1' }} °C</td>
                <td>{{ unit.setpoint | number:'1.1-1' }} °C</td><td>{{ unit.nextDefrost }}</td>
                <td><span class="badge" [class.warn]="unit.status === 'Excursion'" [class.queued]="unit.status === 'Defrost scheduled' || unit.status === 'Defrosting'">{{ unit.status }}</span></td>
              </tr></tbody>
            </table></div>
          </section>
          <aside class="panel policy">
            <p class="eyebrow">UNIT DETAIL</p><h2>{{ detail?.id || 'Select a unit' }}</h2>
            <ng-container *ngIf="detail">
              <p>{{ detail.site }} · setpoint {{ detail.setpoint | number:'1.1-1' }} °C · next defrost {{ detail.nextDefrost }}</p>
              <div class="decision"><span>OPERATOR NOTES</span><div [innerHTML]="notes"></div></div>
            </ng-container>
            <p *ngIf="!detail">Choose a row to see its service notes.</p>
            <button type="button" class="reset" (click)="reset()">Reset fleet state</button>
          </aside>
        </div>
      </ng-container>
    </main>
  `
})
class FleetOverview implements OnInit {
  units: Unit[] = [];
  sites: string[] = [];
  site = '';
  snapshotAt = '';
  error = false;
  detail?: Unit;
  notes: SafeHtml = '';

  private sanitizer = inject(DomSanitizer);

  get excursions(): number { return this.units.filter(unit => unit.status === 'Excursion').length; }
  get queued(): number { return this.units.filter(unit => unit.status === 'Defrost scheduled' || unit.status === 'Defrosting').length; }
  get filteredUnits(): Unit[] { return this.units.filter(unit => !this.site || unit.site === this.site); }

  async ngOnInit(): Promise<void> {
    try {
      await this.load();
    } catch {
      this.error = true;
    }
  }

  async load(): Promise<void> {
    const fleet = await read<{ units: Unit[]; sites: string[]; snapshotAt: string }>('/api/fleet');
    this.units = fleet.units;
    this.sites = fleet.sites;
    this.snapshotAt = fleet.snapshotAt;
  }

  async open(unit: Unit): Promise<void> {
    this.detail = await read<Unit>(`/api/units/${unit.id}`);
    this.notes = this.sanitizer.bypassSecurityTrustHtml(this.detail.notes || 'No notes.');
  }

  async reset(): Promise<void> {
    await fetch('/api/demo/reset', { method: 'POST' });
    this.detail = undefined;
    await this.load();
  }
}

bootstrapApplication(FleetOverview);
