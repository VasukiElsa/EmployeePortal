import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  user = '';
  pass = '';
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin(): void {
    this.message = 'Logging in...';

    // ✅ Pad Employee ID to 10 digits
    const paddedEmpId = this.user.padStart(10, '0');

    // Call Node.js backend API for Employee login
    const url = `http://localhost:3000/login?empId=${paddedEmpId}&password=${this.pass}`;

    this.http.get<any>(url).subscribe({
      next: (response) => {
        console.log(response);

        if (response.message === 'Login successful') {
          // ✅ Save to local storage
          localStorage.setItem('currentEmpId', paddedEmpId);
          localStorage.setItem('isLoggedIn', 'true');

          // ✅ Navigate to dashboard
          this.router.navigate(['/dashboard']);
        } else {
          this.message = response.message || 'Invalid credentials';
        }
      },
      error: (error) => {
        console.error(error);
        this.message = 'Login failed. Check credentials.';
      }
    });
  }
}
