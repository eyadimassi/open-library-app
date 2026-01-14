import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookService } from '../../services/book-service';

@Component({
  selector: 'app-book-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book: any;
  bookId: string = '';

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';

    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe(data => {
        this.book = data;
      });
    }
  }

  getCleanDescription(desc: any): string {
    if (!desc) return 'Pas de description disponible.';
    if (typeof desc === 'string') return desc;
    return desc.value || 'Format inconnu';
  }
}
