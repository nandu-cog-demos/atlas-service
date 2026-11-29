import { Component, Input } from '@angular/core';

@Component({
  selector: 'status-pill',
  template: '<span class="pill" [ngClass]="tone">{{ label }}</span>',
  styles: ['.pill{font-size:10px;font-weight:700;border-radius:12px;padding:3px 8px;display:inline-block}.healthy,.online{background:#e1f4ea;color:#17623f}.watch,.degraded{background:#fff0d8;color:#925207}.alarm,.offline{background:#fbe5e4;color:#a33a34}']
})
export class StatusPillComponent {
  @Input() label = '';
  @Input() tone: 'healthy' | 'watch' | 'alarm' | 'online' | 'degraded' | 'offline' = 'healthy';
}
