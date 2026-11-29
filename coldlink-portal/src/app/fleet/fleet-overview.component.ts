import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FleetDataService } from '../core/fleet-data.service';
import { FleetUnit } from '../core/models';

@Component({
  selector: 'fleet-overview',
  template: '<section class="page"><div class="intro"><div><p class="eyebrow">OPERATIONS / FLEET</p><h1>Refrigeration overview</h1><p class="subtitle">Temperatures, setpoints and schedules across the Northwest network.</p></div><div class="snapshot"><span>TELEMETRY SNAPSHOT</span>Today, 09:42 UTC</div></div><fleet-summary [units]="units"></fleet-summary><div class="toolbar"><div><h2>Fleet units</h2><p>{{ visibleUnits.length }} units visible</p></div><fleet-filter [sites]="sites" [site]="site" (changed)="site = $event" (refresh)="load()"></fleet-filter></div><div class="table-card"><table><caption class="sr-only">Fleet unit telemetry</caption><thead><tr><th>UNIT</th><th>NAME</th><th>SITE</th><th>CURRENT</th><th>SETPOINT</th><th>STATUS</th><th>LAST SEEN</th></tr></thead><tbody><tr unit-row *ngFor="let unit of visibleUnits" [unit]="unit"></tr></tbody></table><empty-state *ngIf="!visibleUnits.length" title="No units found" message="Try clearing the site filter."></empty-state></div><temp-chart></temp-chart></section>',
  styles: ['.page{padding:34px clamp(18px,4vw,55px);max-width:1400px;margin:auto}.intro{display:flex;justify-content:space-between;align-items:end;gap:20px}.eyebrow{color:#277d7c;letter-spacing:1.4px;font-size:10px;font-weight:700;margin:0 0 5px}.page h1{font-size:33px;letter-spacing:-1px;margin:0}.subtitle{color:#64808d;font-size:13px;margin:8px 0}.snapshot{text-align:right;color:#355968;font-size:12px}.snapshot span{display:block;color:#62808d;font-size:9px;letter-spacing:1px;font-weight:700}.toolbar{display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid #dbe6eb;border-bottom:0;border-radius:9px 9px 0 0;padding:14px 16px}.toolbar h2{font-size:17px;margin:0}.toolbar p{font-size:11px;color:#77919a;margin:3px 0 0}.table-card{background:#fff;border:1px solid #dbe6eb;border-radius:0 0 9px 9px;overflow:auto}table{width:100%;border-collapse:collapse}thead{background:#f1f6f8}thead th{padding:8px 12px;text-align:left;color:#5d7a87;font-size:9px;letter-spacing:.7px;white-space:nowrap}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(max-width:700px){.intro{display:block}.snapshot{text-align:left;margin-top:15px}.toolbar{display:block}.toolbar fleet-filter{display:block;margin-top:12px}}']
})
export class FleetOverviewComponent implements OnInit, OnDestroy {
  units: FleetUnit[] = [];
  sites: string[] = [];
  site = '';
  private readonly destroyed = new Subject<void>();

  constructor(private fleet: FleetDataService) {}
  get visibleUnits(): FleetUnit[] { return this.units.filter(unit => !this.site || unit.site === this.site); }
  ngOnInit(): void { this.load(); }
  load(): void {
    this.fleet.getUnits().pipe(takeUntil(this.destroyed)).subscribe(units => {
      this.units = units;
      this.sites = Array.from(new Set(units.map(unit => unit.site)));
    });
  }
  ngOnDestroy(): void { this.destroyed.next(); this.destroyed.complete(); }
}
