import { Component, Input, OnChanges } from '@angular/core';
import { FleetUnit } from '../core/models';

@Component({
  selector: 'fleet-summary',
  template: '<div class="summary"><metric-tile label="MONITORED UNITS" [value]="units.length" hint="Across 4 operating sites"></metric-tile><metric-tile label="IN RANGE" [value]="healthy" hint="Within setpoint tolerance"></metric-tile><metric-tile label="OPEN ALARMS" [value]="alarms" hint="Requires operator review"></metric-tile><metric-tile label="FIRMWARE" value="4.12" hint="Recommended release"></metric-tile></div>',
  styles: ['.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin:22px 0}@media(max-width:760px){.summary{grid-template-columns:repeat(2,1fr)}}']
})
export class FleetSummaryComponent implements OnChanges {
  @Input() units: FleetUnit[] = [];
  healthy = 0;
  alarms = 0;

  ngOnChanges(): void {
    this.healthy = this.units.filter(unit => unit.status === 'Healthy').length;
    this.alarms = this.units.filter(unit => unit.status === 'Alarm').length;
  }
}
