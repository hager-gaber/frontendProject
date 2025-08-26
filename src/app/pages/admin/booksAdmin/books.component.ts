import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../services/admin';

@Component({
  selector: 'app-books-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksAdmin implements OnInit {
  books: any[] = [];
  showAddForm = false;
  newBook: any = { title: '', author: '', description: '', category: '' };
  selectedBook: any = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  
  loadBooks() {
    this.adminService.getAllBooks().subscribe({
      next: (data) => this.books = data,
      error: (err) => console.error(err)
    });
  }

  
  addBook() {
    this.adminService.addBook(this.newBook).subscribe({
      next: () => {
        this.loadBooks();
        this.newBook = { title: '', author: '', description: '', category: '' , price :'', publishedYear: '' };
        this.showAddForm = false;
      },
      error: (err) => console.error(err)
    });
  }

 
  deleteBook(id: string) {
    this.adminService.deleteBook(id).subscribe({
      next: () => {
        this.books = this.books.filter(b => b._id !== id);
      },
      error: (err) => console.error(err)
    });
  }

  
  editBook(book: any) {
    this.selectedBook = { ...book };
  }

  
  updateBook() {
    this.adminService.updateBook(this.selectedBook._id, this.selectedBook).subscribe({
      next: () => {
        this.loadBooks();
        this.selectedBook = null;
      },
      error: (err) => console.error(err)
    });
  }

 
  cancelEdit() {
    this.selectedBook = null;
  }
}
