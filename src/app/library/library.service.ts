import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Library {
  id: number;
  name: string;
  location: string;
}

@Injectable({ providedIn: 'root' })
export class LibraryService {
  private apiUrl = 'https://localhost:7238/api/Library'; // .NET API

  constructor(private http: HttpClient) {}

  getLibraries(): Observable<Library[]> {
    return this.http.get<Library[]>(this.apiUrl);
  }

  addLibrary(library: Library): Observable<Library> {
    return this.http.post<Library>(this.apiUrl, library);
  }
}
