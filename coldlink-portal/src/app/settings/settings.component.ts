import { Component } from '@angular/core';

@Component({
  selector: 'portal-settings',
  template: '<section class="page"><p class="eyebrow">ADMINISTRATION / SETTINGS</p><h1>Workspace settings</h1><p class="sub">Operator profile and notification preferences for this workspace.</p><profile-card></profile-card><notification-form></notification-form></section>',
  styles: ['.page{padding:34px clamp(18px,4vw,55px);max-width:850px;margin:auto}.eyebrow{color:#277d7c;font-size:10px;letter-spacing:1.3px;font-weight:700}.page h1{margin:4px 0;font-size:32px}.sub{color:#66818d;font-size:13px;margin:8px 0 24px}']
})
export class SettingsComponent {}
