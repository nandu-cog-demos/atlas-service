import { Component } from '@angular/core';

@Component({
  selector: 'profile-card',
  template: '<article class="profile"><div class="avatar">MC</div><div><h2>Maya Chen</h2><p>Fleet operations lead</p><small>maya.chen@coldlink.example</small></div><button type="button">Edit profile</button></article>',
  styles: ['.profile{background:#fff;border:1px solid #dbe6eb;border-radius:9px;padding:18px;display:flex;align-items:center;gap:13px}.avatar{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#dff3ef;color:#177873;font-weight:700}.profile h2{font-size:15px;margin:0}.profile p,.profile small{display:block;color:#78919b;font-size:11px;margin:3px 0}.profile button{margin-left:auto;background:#fff;border:1px solid #bdd3d8;color:#277773;border-radius:5px;padding:7px;font-size:11px}']
})
export class ProfileCardComponent {}
