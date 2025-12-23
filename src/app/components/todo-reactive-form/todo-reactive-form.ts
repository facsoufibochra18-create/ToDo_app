import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-todo-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-reactive-form.html',
  styleUrls: ['./todo-reactive-form.css']
})
export class TodoReactiveFormComponent implements OnInit {
  loginForm: FormGroup;
  isLoggedIn = false;
  loginError = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      login: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  ngOnInit() {
    // Vérifier si l'utilisateur est déjà connecté
    this.authService.isAuthenticated().subscribe(
      status => {
        this.isLoggedIn = status;
        // Si déjà connecté, rediriger vers todos
        if (status) {
          this.router.navigate(['/todos']);
        }
      }
    );
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.loginError = '';
      
      const credentials = this.loginForm.value;
      
      // Appeler le service d'authentification
      this.authService.login(credentials).subscribe({
        next: (user) => {
          this.isLoading = false;
          
          // Forcer une vérification immédiate
          setTimeout(() => {
            // Vérifier si le token est bien stocké
            const token = localStorage.getItem('authToken');
            if (token) {
              // Rediriger VERS LA PAGE PRINCIPALE
              this.router.navigate(['/todos']).then(success => {
                if (!success) {
                  // Si la navigation échoue, recharger la page
                  window.location.href = '/todos';
                }
              });
            } else {
              this.loginError = 'Authentication failed. Please try again.';
            }
          }, 100);
        },
        error: (error) => {
          this.isLoading = false;
          this.loginError = 'Invalid credentials. Use: test@example.com / password';
        }
      });
    }
  }

  logout() {
    this.authService.logout();
    // Forcer le rechargement pour s'assurer que l'état est mis à jour
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }

  goToTodos() {
    this.router.navigate(['/todos']);
  }
}