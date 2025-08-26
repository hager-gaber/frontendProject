import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, HttpClientModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  activeTab: 'login' | 'signup' = 'login';
  loginForm: FormGroup;
  signupForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });

    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      role: ['user', Validators.required]
    }, { validators: this.passwordMatchValidator });   
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      control.get('confirmPassword')?.setErrors({ mismatch: true });
    } else {
      control.get('confirmPassword')?.setErrors(null);
    }
    return null;
  }

  onLogin() {
    this.http.post('http://localhost:3000/api/users/login', this.loginForm.value)
      .subscribe({
        next: (res: any) => {
          this.errorMessage = '';
          this.successMessage = 'Login successful!';
          localStorage.setItem('token', res.token);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.successMessage = '';
          this.errorMessage = err.error?.message || 'Invalid email or password';
        }
      });
  }

  onSignup() {
    this.http.post('http://localhost:3000/api/users/signup', this.signupForm.value)
      .subscribe({
        next: (res: any) => {
          this.errorMessage = '';
          this.successMessage = 'Signup successful! Please login.';
          this.activeTab = 'login';
        },
        error: (err) => {
          this.successMessage = '';
          this.errorMessage = err.error?.message || 'Signup failed!';
        }
      });
  }
}
