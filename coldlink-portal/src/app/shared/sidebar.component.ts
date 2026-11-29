import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: '<aside class="sidebar"><p class="label">WORKSPACE</p><a routerLink="/fleet" routerLinkActive="active">◈ <span>Fleet overview</span></a><a routerLink="/operations/alarms" routerLinkActive="active">⚠ <span>Alarms <em>3</em></span></a><a routerLink="/operations/sites" routerLinkActive="active">⌖ <span>Sites</span></a><p class="label secondary">ADMINISTRATION</p><a routerLink="/settings" routerLinkActive="active">⚙ <span>Settings</span></a><div class="sidebar-foot">Last sync<br><strong>Today, 09:42 UTC</strong></div></aside>',
  styles: ['.sidebar{width:218px;background:#fff;border-right:1px solid #dce6eb;min-height:calc(100vh - 64px);padding:22px 12px;display:flex;flex-direction:column}.label{font-size:10px;color:#64808d;letter-spacing:1.4px;padding:0 14px;margin:0 0 8px;font-weight:700}.label.secondary{margin-top:28px}.sidebar a{padding:10px 14px;border-radius:7px;color:#46616e;text-decoration:none;font-size:13px;display:flex;gap:11px;align-items:center}.sidebar a.active{background:#e1f3f0;color:#116b6b;font-weight:700}.sidebar em{font-style:normal;background:#f6dec8;color:#9c4e1d;border-radius:10px;padding:2px 6px;font-size:10px;margin-left:auto}.sidebar-foot{margin-top:auto;color:#88a0a9;font-size:11px;padding:14px}.sidebar-foot strong{color:#4c6873;font-weight:600}']
})
export class SidebarComponent {}
