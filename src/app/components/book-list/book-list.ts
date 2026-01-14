import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookService } from '../../services/book-service';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, SearchBar],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit{
  private bookService = inject(BookService);
  private router = inject(Router);
  booksList: any[] = [];

  ngOnInit(): void {
  
    this.bookService.getBooks().subscribe((data) => {
      this.booksList = data.works;
    });
  }

  onSearch(criteria: { title: string, year?: number }) {
    if (!criteria.title && !criteria.year) {
      this.ngOnInit();
      return;
    }

    this.bookService.searchBooks(criteria.title, criteria.year).subscribe({
      next: (data) => {
        this.booksList = data.docs || [];
      },
      error: (err) => {
        console.error('Erreur API :', err); 
      }
    });
  }
  showDetails(book: any) {
    const id = book.key.replace('/works/', '');
    this.router.navigate(['/details', id]);
  }
}