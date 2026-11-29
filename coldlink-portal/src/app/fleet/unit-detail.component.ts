import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FleetUnit } from '../core/models';

@Component({
  selector: 'unit-detail',
  template: '<section class="page"><button class="back" routerLink="/fleet">← Fleet overview</button><div *ngIf="unit; else missing"><div class="heading"><div><p class="eyebrow">UNIT DETAIL / {{ unit.id }}</p><h1>{{ unit.name }}</h1><p class="subtitle">{{ unit.site }} · Firmware {{ unit.firmware }}</p></div><status-pill [label]="unit.status" [tone]="tone"></status-pill></div><div class="detail-grid"><article><span>CURRENT TEMPERATURE</span><strong>{{ unit.temperature | number: "1.1-1" }} °C</strong><small>Target {{ unit.setpoint }} °C</small></article><article><span>LAST TELEMETRY</span><strong>{{ unit.lastSeen }}</strong><small>Heartbeat within expected window</small></article><article><span>OPERATING REGION</span><strong>{{ unit.region }}</strong><small>Assigned site policy: frozen</small></article></div><div class="detail-card"><h2>Recent events</h2><p>09:42 · Telemetry heartbeat received</p><p>08:17 · Setpoint confirmed at {{ unit.setpoint }} °C</p><p>Yesterday · Operator review completed</p></div></div><ng-template #missing><empty-state title="Unit not found" message="Return to the fleet overview to choose another unit."></empty-state></ng-template></section>',
  styles: ['.page{padding:34px clamp(18px,4vw,55px);max-width:1100px;margin:auto}.back{border:0;background:none;color:#177b78;padding:0;font-size:12px;cursor:pointer}.heading{display:flex;justify-content:space-between;align-items:end;margin:28px 0 22px}.eyebrow{color:#277d7c;font-size:10px;font-weight:700;letter-spacing:1.3px}.heading h1{font-size:32px;margin:4px 0}.subtitle{color:#66818d;font-size:13px}.detail-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.detail-grid article,.detail-card{background:#fff;border:1px solid #dbe6eb;border-radius:9px;padding:18px}.detail-grid span{display:block;font-size:10px;letter-spacing:1px;color:#66818d;font-weight:700}.detail-grid strong{display:block;font-size:22px;margin:7px 0}.detail-grid small{color:#7d969d;font-size:11px}.detail-card{margin-top:15px}.detail-card h2{font-size:16px;margin:0 0 14px}.detail-card p{border-top:1px solid #e8eff2;padding:10px 0;margin:0;color:#58727e;font-size:12px}@media(max-width:650px){.detail-grid{grid-template-columns:1fr}.heading{display:block}.heading status-pill{display:block;margin-top:10px}}']
})
export class UnitDetailComponent implements OnInit, OnDestroy {
  unit?: FleetUnit;
  private readonly destroyed = new Subject<void>();
  constructor(private route: ActivatedRoute, private router: Router) {}
  get tone(): 'healthy' | 'watch' | 'alarm' { return (this.unit?.status || 'Healthy').toLowerCase() as 'healthy' | 'watch' | 'alarm'; }
  ngOnInit(): void { this.route.data.pipe(takeUntil(this.destroyed)).subscribe(data => this.unit = data.unit); }
  ngOnDestroy(): void { this.destroyed.next(); this.destroyed.complete(); }
}
