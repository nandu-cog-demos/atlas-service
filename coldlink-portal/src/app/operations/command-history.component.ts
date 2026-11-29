import { Component } from '@angular/core';

@Component({
  selector: 'command-history',
  template: '<article class="history"><div><h2>Recent command reviews</h2><p>Auditable actions from the current shift</p></div><span>3 events</span><ul><li><b>Setpoint reviewed</b><small>CL-3101 · Maya Chen · 09:18 UTC</small></li><li><b>Maintenance window approved</b><small>Tacoma Hub · Eli Stone · 08:52 UTC</small></li></ul></article>',
  styles: ['.history{margin-top:16px;background:#fff;border:1px solid #dbe6eb;border-radius:9px;padding:16px}.history h2{font-size:15px;margin:0}.history p{font-size:11px;color:#78919b;margin:4px 0}.history>span{float:right;margin-top:-31px;color:#63808d;font-size:11px}.history ul{list-style:none;padding:9px 0 0;margin:8px 0 0;border-top:1px solid #e7eef1}.history li{display:inline-flex;flex-direction:column;width:49%;padding:5px 0}.history li small{color:#829aa2;font-size:10px;margin-top:3px}']
})
export class CommandHistoryComponent {}
