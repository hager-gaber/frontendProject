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
  selectedFile: File | null = null;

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
      role: ['user', Validators.required],
      photo: [null]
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

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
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
    const formData = new FormData();
    formData.append('name', this.signupForm.get('name')?.value);
    formData.append('email', this.signupForm.get('email')?.value);
    formData.append('password', this.signupForm.get('password')?.value);
    formData.append('confirmPassword', this.signupForm.get('confirmPassword')?.value);
    formData.append('role', this.signupForm.get('role')?.value);

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    this.http.post('http://localhost:3000/api/users/signup', formData )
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
