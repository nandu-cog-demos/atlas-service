import { Component, Input } from '@angular/core';

@Component({
  selector: 'empty-state',
  template: '<div class="empty"><div class="icon">✓</div><h3>{{ title }}</h3><p>{{ message }}</p></div>',
  styles: ['.empty{text-align:center;padding:34px;color:#5c7783}.icon{margin:auto;width:34px;height:34px;border-radius:50%;background:#e1f4ea;color:#247352;padding:6px}.empty h3{margin:10px 0 3px;color:#26485a;font-size:15px}.empty p{font-size:12px;margin:0}']
})
export class EmptyStateComponent {
  @Input() title = 'Nothing here';
  @Input() message = 'No records match your current filters.';
}
