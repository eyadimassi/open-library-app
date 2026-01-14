import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  title: string = '';
  year: number | undefined;
  yearsList: number[] = [];

  constructor() {
    const currentYear = 2026;
    for (let i = currentYear; i >= 1900; i--) {
      this.yearsList.push(i);
    }
  }

  @Output() searchRequest = new EventEmitter<{title: string, year?: number}>();

  search() {
    const yearNumber = this.year ? Number(this.year) : undefined;
    
    this.searchRequest.emit({
      title: this.title,
      year: yearNumber
    });
  }
}

