import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibraryService, Library } from '../library.service';

@Component({
  selector: 'app-library-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './library-list.component.html'
})
export class LibraryListComponent implements OnInit {
  libraries: Library[] = [];
  newLibrary: Partial<Library> = { name: '', location: '' };

  constructor(private libraryService: LibraryService) {}

  ngOnInit(): void {
    this.loadLibraries();
  }

  loadLibraries() {
    this.libraryService.getLibraries().subscribe(data => this.libraries = data);
  }

  addLibrary() {
    if (!this.newLibrary.name || !this.newLibrary.location) return;

    this.libraryService.addLibrary(this.newLibrary as Library).subscribe(() => {
      this.newLibrary = { name: '', location: '' };
      this.loadLibraries();
    });
  }
}
