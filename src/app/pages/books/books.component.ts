import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/books';
import { Book } from '../../models/book.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit {
  books: Book[] = [];
  selectedBook: Book | null = null;
  searchName: string = '';
  searchResult: Book | null = null;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe({
      next: (data) => (this.books = data),
      error: (err) => console.error('Error fetching books', err)
    });
  }

  seeBookDetails(book: Book): void {
    this.selectedBook = book;
  }

  closeDetails(): void {
    this.selectedBook = null;
  }

  searchBook(): void {
    if (!this.searchName.trim()) return;
    this.bookService.getBookByName(this.searchName).subscribe({
      next: (data) => (this.searchResult = data),
      error: (err) => {
        console.error('Error searching book', err);
        this.searchResult = null;
      }
    });
  }

  clearSearch(): void {
    this.searchName = '';
    this.searchResult = null;
  }
}
