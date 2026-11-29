import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FleetDataService } from '../core/fleet-data.service';
import { Alarm } from '../core/models';

@Component({
  selector: 'portal-alarms',
  template: '<section class="page"><div class="heading"><div><p class="eyebrow">OPERATIONS / ALARMS</p><h1>Review queue</h1><p class="sub">Prioritized events that need an operator decision.</p></div><button class="export" type="button">Export queue</button></div><div class="tabs"><button [class.selected]="filter === \'all\'" (click)="filter = \'all\'">All <b>{{ alarms.length }}</b></button><button [class.selected]="filter === \'open\'" (click)="filter = \'open\'">Needs review <b>{{ openCount }}</b></button><button [class.selected]="filter === \'ack\'" (click)="filter = \'ack\'">Acknowledged</button></div><div class="alarm-card"><alarm-row *ngFor="let alarm of visible" [alarm]="alarm" (acknowledge)="acknowledge($event)"></alarm-row><empty-state *ngIf="!visible.length" title="Queue is clear" message="No alarms match this view."></empty-state></div><command-history></command-history></section>',
  styles: ['.page{padding:34px clamp(18px,4vw,55px);max-width:1150px;margin:auto}.heading{display:flex;justify-content:space-between;align-items:end}.eyebrow{color:#277d7c;font-size:10px;letter-spacing:1.3px;font-weight:700}.heading h1{margin:4px 0;font-size:32px}.sub{color:#66818d;font-size:13px}.export{border:1px solid #bcd2d8;background:#fff;border-radius:6px;padding:8px 12px;color:#287370;font-size:12px}.tabs{margin:26px 0 0;display:flex;gap:4px}.tabs button{border:0;background:none;padding:10px 13px;color:#68828d;font-size:12px}.tabs button.selected{color:#1d6f70;border-bottom:2px solid #2b9691;font-weight:700}.tabs b{background:#e5f2f1;border-radius:10px;padding:2px 6px;font-size:10px}.alarm-card{background:#fff;border:1px solid #dbe6eb;border-radius:9px;overflow:hidden}']
})
export class AlarmsComponent implements OnInit, OnDestroy {
  alarms: Alarm[] = [];
  filter = 'all';
  private readonly destroyed = new Subject<void>();
  constructor(private fleet: FleetDataService) {}
  get openCount(): number { return this.alarms.filter(alarm => !alarm.acknowledged).length; }
  get visible(): Alarm[] { return this.alarms.filter(alarm => this.filter === 'all' || (this.filter === 'open' ? !alarm.acknowledged : alarm.acknowledged)); }
  ngOnInit(): void { this.fleet.getAlarms().pipe(takeUntil(this.destroyed)).subscribe(alarms => this.alarms = alarms); }
  acknowledge(alarm: Alarm): void { alarm.acknowledged = true; }
  ngOnDestroy(): void { this.destroyed.next(); this.destroyed.complete(); }
}
