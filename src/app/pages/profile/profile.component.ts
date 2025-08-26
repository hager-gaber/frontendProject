import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],

})
export class ProfileComponent implements OnInit {
  user: any = null;
  loading = true;
  error = '';
  editMode = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getProfile();
  }

  getProfile() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.error = 'No token found. Please login again.';
      this.loading = false;
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>('http://localhost:3000/api/users/me', { headers })
      .subscribe({
        next: (res) => {
          this.user = res.data.user;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to load profile';
          this.loading = false;
        }
      });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  updateProfile() {
    const token = localStorage.getItem('token');
    if (!token) return;

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.put<any>('http://localhost:3000/api/users/me', this.user, { headers })
      .subscribe({
        next: (res) => {
          this.user = res.data.user;
          this.editMode = false;
          alert('Profile updated successfully!');
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to update profile');
        }
      });
  }
}
