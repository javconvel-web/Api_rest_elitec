
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Autor } from '../models/autor';

@Injectable({
  providedIn: 'root',
})
export class AutorService {

  constructor(private http: HttpClient) {}

  listaAutor(): Observable<Autor[]> {
    return this.http.get<Autor[]>('http://localhost:8091/api/autor');
  }

  insertarAutor(autor: Autor): Observable<any> {
    return this.http.post('http://localhost:8091/api/autor', autor);
  }

  eliminarAutor(id: number): Observable<any> {
    return this.http.delete('http://localhost:8091/api/autor/' + id);
  }

  actualizarAutor(id: number, data: Autor): Observable<any> {
    return this.http.put('http://localhost:8091/api/autor/' + id, data);
  }

  consultaAutor(
    nombres: string,
    apellidos: string,
    pais: number | string,
    grado: number | string,
    estado: number | string
  ): Observable<Autor[]> {

    const params = new HttpParams()
      .set('nombres', nombres ?? '')
      .set('apellidos', apellidos ?? '')
      .set('pais', String(pais ?? -1))
      .set('grado', String(grado ?? -1))
      .set('estado', String(estado ?? -1));

    return this.http.get<Autor[]>(
      'http://localhost:8091/api/autor/consultaDinamica',
      { params }
    );
  }
}
