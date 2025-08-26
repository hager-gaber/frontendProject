import { Injectable  } from '@angular/core';
import { HttpClient , HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:3000/api/admins';  

  constructor(private http: HttpClient) {}


  private getHeaders() {
    const token = localStorage.getItem('token'); 
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

//  Users
getAllUsers(): Observable<any> {
  return this.http.get(`${this.apiUrl}/users`, { headers: this.getHeaders() });
}

deleteUser(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/user/${id}`, { headers: this.getHeaders() });
}

//  Books
getAllBooks(): Observable<any> {
  return this.http.get(`${this.apiUrl}/books`, { headers: this.getHeaders() });
}

updateBook(id: string, bookData: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/books/${id}`, bookData, { headers: this.getHeaders() });
}


addBook(bookData: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/books`, bookData, { headers: this.getHeaders() });
}

deleteBook(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/books/${id}`, { headers: this.getHeaders() });
}

//  Categories
addCategory(categoryData: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/categories`, categoryData, { headers: this.getHeaders() });
}

deleteCategory(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/categories/${id}`, { headers: this.getHeaders() });
}
}