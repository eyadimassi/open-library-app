import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private baseUrl = 'https://openlibrary.org';

  getBooks(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/subjects/computers.json`);
  }

  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/works/${id}.json`);
  }

  searchBooks(title: string, year?: number): Observable<any> {
    let params: string[] = [];

    if (title && title.trim().length > 0) {
      const cleanTitle = encodeURIComponent(title.trim());
      params.push(`title=${cleanTitle}`);
      if (year) params.push(`first_publish_year=${year}`);
    } 
    else if (year) {
      params.push(`q=${year}`);
      params.push(`first_publish_year=${year}`);
    }

    const queryString = params.join('&');
    return this.http.get<any>(`${this.baseUrl}/search.json?${queryString}`);
  }
}
