import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'portal-login',
  template: '<div class="login-shell"><div class="login-card"><div class="brand"><span>✳</span><div><strong>Arctis ColdLink</strong><small>FLEET OPERATIONS</small></div></div><p class="eyebrow">OPERATOR ACCESS</p><h1>Welcome back</h1><p class="sub">Sign in to review fleet health across your operating sites.</p><form [formGroup]="form" (ngSubmit)="submit()"><label>Email<input type="email" formControlName="email" placeholder="operator@coldlink.example"></label><label>Password<input type="password" formControlName="password" placeholder="••••••••"></label><p class="error" *ngIf="failed">Check your email and password, then try again.</p><button type="submit" [disabled]="form.invalid || busy">{{ busy ? "Signing in…" : "Sign in to portal" }}</button></form><p class="hint">Training workspace · use any valid email and four-character password</p></div></div>',
  styles: ['.login-shell{min-height:100vh;display:grid;place-items:center;background:#112d42;padding:24px}.login-card{background:#fff;width:min(100%,430px);padding:38px;border-radius:13px;box-shadow:0 20px 60px #061b2b77}.brand{display:flex;gap:10px;align-items:center;color:#163348;margin-bottom:44px}.brand span{background:#dff6ee;border-radius:8px;color:#14817a;font-size:23px;padding:6px 10px}.brand strong{display:block;font-size:17px}.brand small{display:block;letter-spacing:2px;font-size:8px;color:#67828e;margin-top:3px}.eyebrow{color:#23827b;font-size:10px;letter-spacing:1.3px;font-weight:700;margin:0 0 6px}.login-card h1{font-size:29px;margin:0;letter-spacing:-1px}.sub{color:#63808c;font-size:13px;margin:8px 0 25px}.login-card label{display:block;color:#395967;font-size:12px;font-weight:600;margin:13px 0}.login-card input{display:block;width:100%;margin-top:6px;padding:11px;border:1px solid #c9d8df;border-radius:6px;font-size:13px}.login-card button{width:100%;border:0;border-radius:6px;background:#117d78;color:#fff;padding:12px;margin-top:10px;font-weight:700}.login-card button:disabled{opacity:.6}.error{color:#a33a34;font-size:12px}.hint{font-size:10px;color:#7d969d;text-align:center;margin:24px 0 0}']
})
export class LoginComponent {
  form: UntypedFormGroup;
  busy = false;
  failed = false;

  constructor(private forms: UntypedFormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.forms.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.busy = true;
    this.failed = false;
    this.auth.login(this.form.value.email, this.form.value.password).subscribe(valid => {
      this.busy = false;
      this.failed = !valid;
      if (valid) this.router.navigate(['/fleet']);
    });
  }
}
