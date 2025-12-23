import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-head-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css']
})
export class HeadBarComponent implements OnInit {
  isLoggedIn = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // S'abonner aux changements d'état d'authentification
    this.authService.isAuthenticated().subscribe(
      status => {
        console.log('HeadBar auth status changed:', status);
        this.isLoggedIn = status;
        
        // Si déconnecté et sur une page protégée, rediriger
        if (!status && this.isProtectedPage()) {
          this.router.navigate(['/login']);
        }
      }
    );
  }

  private isProtectedPage(): boolean {
    const currentRoute = this.router.url;
    return currentRoute.includes('/todos') || currentRoute.includes('/new');
  }

  logout() {
    this.authService.logout();
    // Forcer une navigation vers login
    this.router.navigate(['/login']).then(() => {
      // Recharger pour s'assurer que tout est propre
      window.location.reload();
    });
  }
}