import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router , RouterLink} from '@angular/router';
import { AuthService } from '../services/auth';


@Component({
   standalone: true,
  imports: [CommonModule, FormsModule , RouterLink ],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {

  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';

  showPassword = false;
  loading = false;
  errorMessage = '';

  async login() {

    if (!this.email || !this.password) {

      this.errorMessage =
        'Please enter email and password';

      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {

      const result = await this.authService.login(
        this.email,
        this.password
      );

      console.log('Login successful:', result);

      // Role-based navigation can be added here.
      // For now, return to home after successful authentication.

      await this.router.navigate(['/']);

    } catch (error: any) {

      console.error('Login error:', error);

      this.errorMessage =
        error.code === 'auth/invalid-credential'
          ? 'Invalid email or password'
          : error.message || 'Login failed. Please try again.';

    } finally {

      this.loading = false;

    }

  }
 

}
