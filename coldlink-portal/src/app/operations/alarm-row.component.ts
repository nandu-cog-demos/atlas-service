import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Alarm } from '../core/models';

@Component({
  selector: 'alarm-row',
  template: '<div class="row"><span class="severity" [class.high]="alarm.severity === \'High\'" [class.medium]="alarm.severity === \'Medium\'">{{ alarm.severity }}</span><div class="description"><strong>{{ alarm.title }}</strong><small>{{ alarm.id }} · {{ alarm.unitId }} · opened {{ alarm.opened }}</small></div><span class="state">{{ alarm.acknowledged ? "Acknowledged" : "Needs review" }}</span><button type="button" (click)="acknowledge.emit(alarm)">Review</button></div>',
  styles: ['.row{display:flex;align-items:center;gap:14px;padding:13px 16px;border-top:1px solid #e7eef1}.severity{font-size:10px;border-radius:12px;padding:4px 8px;background:#e4f4e9;color:#24704d;font-weight:700}.severity.high{background:#fbe5e4;color:#a33a34}.severity.medium{background:#fff0d8;color:#925207}.description{flex:1}.description strong{display:block;font-size:13px;color:#254958}.description small{display:block;color:#829aa2;font-size:10px;margin-top:4px}.state{color:#66828c;font-size:11px}.row button{border:1px solid #b9d1d4;background:#fff;color:#267873;padding:6px 9px;border-radius:5px;font-size:11px}@media(max-width:650px){.state{display:none}}']
})
export class AlarmRowComponent {
  @Input() alarm!: Alarm;
  @Output() acknowledge = new EventEmitter<Alarm>();
}
