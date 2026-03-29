import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="container login-page">
      <div class="login-card card">
        <h2>Accès Administrateur</h2>
        <p>Entrez votre mot de passe pour gérer les produits.</p>
        <form (ngSubmit)="login()">
          <div class="form-group">
            <input type="password" [(ngModel)]="password" name="password" placeholder="Mot de passe" required>
          </div>
          <button type="submit" class="btn-primary w-100">Se connecter</button>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .login-page { padding: 100px 0; display: flex; justify-content: center; }
    .login-card { padding: 40px; max-width: 400px; width: 100%; text-align: center; }
    h2 { margin-bottom: 10px; }
    p { margin-bottom: 30px; color: #666; }
    .form-group { margin-bottom: 20px; input { width: 100%; padding: 15px; border: 2px solid var(--primary); border-radius: 8px; font-size: 1.2rem; } }
    .w-100 { width: 100%; font-size: 1.2rem; padding: 15px; }
  `]
})
export class AdminLoginComponent {
  password = '';
  auth = inject(AuthService);
  router = inject(Router);

  login() {
    if (this.auth.login(this.password)) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      alert('Mot de passe incorrect');
    }
  }
}
