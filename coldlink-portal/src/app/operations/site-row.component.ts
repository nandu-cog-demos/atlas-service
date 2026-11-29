import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Site } from '../core/models';

@Component({
  selector: 'site-row',
  template: '<div class="site-row"><div class="marker">⌖</div><div class="site"><strong>{{ site.name }}</strong><small>{{ site.city }} · {{ site.units }} units</small></div><div class="owner">{{ site.owner }}</div><status-pill [label]="site.status" [tone]="tone"></status-pill><button type="button" (click)="selected.emit(site)">Edit</button></div>',
  styles: ['.site-row{display:flex;align-items:center;gap:12px;padding:13px 16px;border-top:1px solid #e7eef1}.marker{width:29px;height:29px;border-radius:7px;display:grid;place-items:center;background:#e1f3f0;color:#22827d}.site{flex:1}.site strong{display:block;font-size:12px}.site small,.owner{color:#77919a;font-size:11px}.owner{width:120px}.site-row button{border:1px solid #c1d4da;background:#fff;color:#287572;border-radius:5px;padding:5px 10px;font-size:11px}@media(max-width:650px){.owner{display:none}}']
})
export class SiteRowComponent {
  @Input() site!: Site;
  get tone(): 'online' | 'degraded' | 'offline' { return this.site.status.toLowerCase() as 'online' | 'degraded' | 'offline'; }
  @Output() selected = new EventEmitter<Site>();
}
