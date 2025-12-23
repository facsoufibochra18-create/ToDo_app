import { Component , OnInit  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBarComponent } from './components/head-bar/head-bar';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeadBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  title = 'todo-app';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Rediriger vers /todos si déjà connecté et sur la page d'accueil
    this.authService.isAuthenticated().subscribe(isLoggedIn => {
      if (isLoggedIn && this.router.url === '/') {
        this.router.navigate(['/todos']);
      }
    });
  }
}