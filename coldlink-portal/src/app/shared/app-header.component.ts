import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  template: '<header class="header"><button class="menu" type="button" aria-label="Toggle navigation" (click)="menu.emit()">☰</button><div><strong>Arctis ColdLink</strong><small>FLEET OPERATIONS</small></div><button class="account" type="button" (click)="signedOut.emit()">Sign out</button></header>',
  styles: ['.header{height:64px;background:#112d42;color:#fff;display:flex;align-items:center;padding:0 28px;gap:16px}.menu{background:none;border:0;color:#b5e8dd;font-size:19px}.header strong{display:block;font-size:17px}.header small{display:block;color:#9db9c5;font-size:9px;letter-spacing:2px}.account{margin-left:auto;background:transparent;border:1px solid #678391;border-radius:5px;padding:6px 10px;color:#d4e5e8;font-size:12px}']
})
export class AppHeaderComponent {
  @Output() menu = new EventEmitter<void>();
  @Output() signedOut = new EventEmitter<void>();
}
