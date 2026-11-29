import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'fleet-filter',
  template: '<div class="filter"><label>Site <select [value]="site" (change)="changed.emit($any($event.target).value)"><option value="">All sites</option><option *ngFor="let item of sites" [value]="item">{{ item }}</option></select></label><button type="button" (click)="refresh.emit()">↻ Refresh snapshot</button></div>',
  styles: ['.filter{display:flex;gap:10px;align-items:center}.filter label{font-size:12px;font-weight:600;color:#4b6875}.filter select,.filter button{border:1px solid #c5d6dd;background:#fff;border-radius:6px;padding:7px 9px;color:#2d5262;font-size:12px}.filter button{cursor:pointer}']
})
export class FleetFilterComponent {
  @Input() sites: string[] = [];
  @Input() site = '';
  @Output() changed = new EventEmitter<string>();
  @Output() refresh = new EventEmitter<void>();
}
