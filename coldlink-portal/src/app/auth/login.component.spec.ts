import { fakeAsync, tick } from '@angular/core/testing';
import { UntypedFormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { LoginComponent } from './login.component';

describe('Operator login', () => {
  const router = { navigate: jasmine.createSpy('navigate') };

  it('requires an email and password', () => {
    const login = new LoginComponent(new UntypedFormBuilder(), new AuthService(), router as unknown as Router);
    expect(login.form.invalid).toBeTrue();
  });

  it('navigates to the fleet after a valid sign-in', fakeAsync(() => {
    const auth = new AuthService();
    const login = new LoginComponent(new UntypedFormBuilder(), auth, router as unknown as Router);
    login.form.setValue({ email: 'operator@example.com', password: 'test' });
    login.submit();
    tick(200);
    expect(auth.isAuthenticated()).toBeTrue();
    expect(router.navigate).toHaveBeenCalledWith(['/fleet']);
  }));
});
