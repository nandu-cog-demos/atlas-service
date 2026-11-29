import { Component } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'notification-form',
  template: '<form [formGroup]="form" (ngSubmit)="save()"><div class="title"><div><h2>Notification policy</h2><p>Choose which fleet events reach your shift inbox.</p></div><span *ngIf="saved">Saved</span></div><label><input type="checkbox" formControlName="temperature"> Temperature excursions</label><label><input type="checkbox" formControlName="heartbeat"> Delayed telemetry heartbeats</label><label><input type="checkbox" formControlName="firmware"> Firmware recommendations</label><button type="submit">Save preferences</button></form>',
  styles: ['form{margin-top:15px;background:#fff;border:1px solid #dbe6eb;border-radius:9px;padding:18px}.title{display:flex;justify-content:space-between}.title h2{font-size:15px;margin:0}.title p{font-size:11px;color:#78919b}.title span{color:#287d6e;font-size:11px}.notification-form label{display:block;padding:10px 0;border-top:1px solid #e7eef1;font-size:12px;color:#466673}.notification-form input{margin-right:9px}.notification-form button{margin-top:12px;border:0;background:#197f78;color:#fff;border-radius:5px;padding:8px 11px;font-size:11px}']
})
export class NotificationFormComponent {
  form = new UntypedFormGroup({
    temperature: new UntypedFormControl(true),
    heartbeat: new UntypedFormControl(true),
    firmware: new UntypedFormControl(false)
  });
  saved = false;
  save(): void { this.saved = true; }
}
