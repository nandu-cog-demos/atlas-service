import { Component, Input } from '@angular/core';
import { FleetUnit } from '../core/models';

@Component({
  selector: 'tr[unit-row]',
  template: '<th scope="row"><a [routerLink]="[\'/fleet/unit\', unit.id]">{{ unit.id }}</a></th><td><strong>{{ unit.name }}</strong><small>{{ unit.firmware }}</small></td><td>{{ unit.site }}</td><td [class.warn]="unit.status === \'Alarm\'">{{ unit.temperature | number: "1.1-1" }} °C</td><td>{{ unit.setpoint | number: "1.1-1" }} °C</td><td><status-pill [label]="unit.status" [tone]="tone"></status-pill></td><td>{{ unit.lastSeen }}</td>',
  styles: ['tr{cursor:pointer}tr:hover{background:#f5fafb}td,th{padding:9px 12px;border-bottom:1px solid #e7eef1;text-align:left;font-size:12px;white-space:nowrap}th{color:#24485a}td strong{display:block;font-size:12px}td small{color:#8aa0a8;font-size:10px}.warn{color:#a75328;font-weight:700}']
})
export class UnitRowComponent {
  @Input() unit!: FleetUnit;
  get tone(): 'healthy' | 'watch' | 'alarm' { return this.unit.status.toLowerCase() as 'healthy' | 'watch' | 'alarm'; }
}
