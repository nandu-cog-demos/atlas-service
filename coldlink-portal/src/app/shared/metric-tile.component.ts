import { Component, Input } from '@angular/core';

@Component({
  selector: 'metric-tile',
  template: '<article class="tile"><span>{{ label }}</span><strong>{{ value }}</strong><small>{{ hint }}</small></article>',
  styles: ['.tile{background:#fff;border:1px solid #dbe6eb;border-radius:9px;padding:14px 17px;min-width:145px}.tile span{display:block;color:#5e7a87;font-size:10px;font-weight:700;letter-spacing:1px}.tile strong{display:block;color:#153348;font-size:27px;line-height:1.2;margin:4px 0}.tile small{font-size:11px;color:#73909a}']
})
export class MetricTileComponent {
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() hint = '';
}
