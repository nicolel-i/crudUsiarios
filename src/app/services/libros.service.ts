import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  private base = `${environment.apiBaseUrl}/libros`;

  constructor(private http: HttpClient) {}

  getLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.base);
  }

  crearLibro(libro: Libro): Observable<Libro> {
    return this.http.post<Libro>(this.base, libro);
  }

  actualizarLibro(id: string, libro: Libro): Observable<any> {
    const { _id, ...payload } = libro;
    return this.http.put(`${this.base}/${id}`, payload);
  }

  eliminarLibro(id: string): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }
}
