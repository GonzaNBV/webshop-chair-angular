import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  uid: string;
  email: string;
  isAdmin: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<User | null>(null);
  
  private readonly ADMIN_EMAIL = "admin@admin.com";
  private readonly ADMIN_PASSWORD = "adminchair";
  private router = inject(Router);

  isAdmin(): boolean {
    return this.currentUser()?.isAdmin === true;
  }

  login(email: string, pass: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerCaseEmail = email.toLowerCase();

        if (lowerCaseEmail === this.ADMIN_EMAIL && pass === this.ADMIN_PASSWORD) {
          const adminUser: User = { 
            uid: 'admin-id-001', 
            email: this.ADMIN_EMAIL, 
            isAdmin: true 
          };
          this.currentUser.set(adminUser);
          this.router.navigate(['/admin']);
          resolve();
        } else {
          const normalUser: User = { 
            uid: `user-id-${Date.now()}`, 
            email: email, 
            isAdmin: false 
          };
          this.currentUser.set(normalUser);
          this.router.navigate(['/home']);
          resolve();
        }
      }, 1000);
    });
  }

  logout(): void {
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}
