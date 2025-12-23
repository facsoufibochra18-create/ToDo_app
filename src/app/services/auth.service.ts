import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'authToken';
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());

  constructor() {
    // Vérifier au démarrage si un token existe
    this.checkInitialAuth();
  }

  private hasToken(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    return !!token && token.length > 10; // Vérifier que le token n'est pas vide
  }

  private checkInitialAuth() {
    const token = localStorage.getItem(this.tokenKey);
    console.log('Initial token check:', token);
    this.isLoggedInSubject.next(this.hasToken());
  }

  login(credentials: { login: string, password: string }): Observable<User> {
    console.log('Login attempt with:', credentials);
    
    // Vérifier les identifiants
    if (credentials.login === 'test@example.com' && credentials.password === 'password') {
      const fakeUser: User = {
        id: 1,
        login: credentials.login,
        password: credentials.password,
        token: 'fake-jwt-token-' + Date.now() + '-' + Math.random().toString(36).substr(2)
      };

      return of(fakeUser).pipe(
        delay(300),
        tap(user => {
          console.log('Setting token:', user.token);
          localStorage.setItem(this.tokenKey, user.token);
          // FORCER l'émission de la nouvelle valeur
          this.isLoggedInSubject.next(true);
          console.log('Auth state updated to: true');
        })
      );
    } else {
      // Retourner une erreur
      return new Observable(subscriber => {
        setTimeout(() => {
          subscriber.error(new Error('Invalid credentials'));
        }, 300);
      });
    }
  }

  logout(): void {
    console.log('Logging out, removing token');
    localStorage.removeItem(this.tokenKey);
    // FORCER l'émission de la nouvelle valeur
    this.isLoggedInSubject.next(false);
    console.log('Auth state updated to: false');
  }

  isAuthenticated(): Observable<boolean> {
    return this.isLoggedInSubject.asObservable();
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Méthode pour forcer la vérification (utile pour déboguer)
  checkAuthStatus(): boolean {
    const status = this.hasToken();
    this.isLoggedInSubject.next(status);
    return status;
  }
}