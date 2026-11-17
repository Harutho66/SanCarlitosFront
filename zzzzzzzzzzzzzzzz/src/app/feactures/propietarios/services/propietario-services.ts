import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Propietario } from '../models/propietario';


@Service()
export class PropietarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/propietarios`;

    //Registrar Propietario
    
    listar(): Observable<Propietario[]> {
        return this.http.get<Propietario[]>(this.apiUrl);
    } 

    // Obtener por Id

    obtenerPorId(id: number): Observable<Propietario>{
        return this.http.get<Propietario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Propietario

    registrar(propietario: Omit<Propietario, 'id'>): Observable<Propietario> {
    return this.http.post<Propietario>(this.apiUrl, propietario);

    }

    //Actualizar Propietario
      actualizar(id: number, mascota: Omit<Propietario, 'id'>): Observable<Propietario> {
    return this.http.put<Propietario>(`${this.apiUrl}/${id}`, mascota);

    }

    //eliminar Propietario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}
