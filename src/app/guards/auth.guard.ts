import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate() {
    return this.auth.isAuthenticated().pipe(
      take(1), // Prendre seulement la première valeur
      map(isLoggedIn => {
        if (!isLoggedIn) {
          // Rediriger vers la page de login si non authentifié
          this.router.navigate(['/login']);
          return false;
        }
        return true;
      })
    );
  }
}