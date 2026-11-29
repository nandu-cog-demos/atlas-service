import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticatedSubject = new BehaviorSubject<boolean>(false);
  readonly authenticated$ = this.authenticatedSubject.asObservable();

  login(email: string, password: string): Observable<boolean> {
    return of(email.includes('@') && password.length > 3).pipe(
      delay(200),
      tap(valid => this.authenticatedSubject.next(valid))
    );
  }

  logout(): void {
    this.authenticatedSubject.next(false);
  }

  isAuthenticated(): boolean {
    return this.authenticatedSubject.value;
  }
}
