import { Component, Input } from '@angular/core';

@Component({
  selector: 'temp-chart',
  template: '<div class="chart"><div class="chart-head"><strong>Temperature trend</strong><span>Last 24 hours</span></div><div class="bars"><i *ngFor="let value of bars" [style.height.px]="value"></i></div><div class="axis"><span>00:00</span><span>12:00</span><span>Now</span></div></div>',
  styles: ['.chart{border:1px solid #dbe6eb;background:#fff;border-radius:9px;padding:17px;margin-top:16px}.chart-head{display:flex;justify-content:space-between;color:#2b5262;font-size:13px}.chart-head span{color:#78939d;font-size:11px}.bars{height:110px;display:flex;align-items:end;gap:7px;padding:18px 8px 0;border-bottom:1px solid #dbe6eb}.bars i{display:block;flex:1;background:#70cbbb;border-radius:3px 3px 0 0;min-height:12px}.bars i:nth-child(3n){background:#e2a65d}.axis{display:flex;justify-content:space-between;color:#8aa0a8;font-size:10px;padding-top:7px}']
})
export class TempChartComponent {
  @Input() bars = [38, 45, 32, 50, 56, 48, 62, 42, 54, 67, 58, 61, 49, 52, 63, 57];
}
