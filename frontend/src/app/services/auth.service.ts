import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAdmin = signal<boolean>(false);

  constructor(private router: Router) { }

  login(password: string): boolean {
    if (password === 'admin123') {
      this.isAdmin.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this.isAdmin.set(false);
    this.router.navigate(['/admin/login']);
  }

  isLoggedIn() {
    return this.isAdmin;
  }
}
