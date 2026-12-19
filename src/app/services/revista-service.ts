import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Revista } from '../models/revista';

@Injectable({
  providedIn: 'root',
})
export class RevistaService {

   constructor(private http: HttpClient){}


     listaRevista(): Observable<Revista[]>{
       return this.http.get<Revista[]>('http://localhost:8091/api/revistas')
     }

     registraRevista(formData: Revista): any{
        console.log('>>> registraRevista [ini]');
        console.log('formData: ', formData);
        console.log('>>> registraRevista [fin]');
        return this.http.post('http://localhost:8091/api/revistas',formData );
      }
      
      eliminarRevista(id:number):Observable<any>{
        return this.http.delete('http://localhost:8091/api/revistas/'+id);
      }

      actualizarRevista(id:number, data:Revista):Observable<any>{
        return this.http.put('http://localhost:8091/api/revistas/'+id, data);
      }


      consultaRevista(
            nombre: string,
            fechaCreacion: string,
            pais: number | string,
            tipoRevista: number | string,
            estado: number | string): Observable<Revista[]> {
                let params = new HttpParams()
                  .set('nombre', nombre ?? '')
                  .set('pais', String(pais ?? -1))
                  .set('tipoRevista', String(tipoRevista ?? -1))
                  .set('estado', String(estado ?? -1));
                if (fechaCreacion && fechaCreacion.trim() !== '') {
                  params = params.set('fechaCreacion', fechaCreacion);
                }
      return this.http.get<Revista[]>(`http://localhost:8091/api/revistas/consultaDinamica`, { params });
    }
}
