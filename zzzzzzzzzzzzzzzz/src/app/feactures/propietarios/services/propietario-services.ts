import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Propietario } from '../models/propietario';
import { PropietariosCreate } from '../models/propietarios-create';

@Service()
export class propietariosServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/propietarios`;

    //Listar propietarios
    
    listar(): Observable<Propietario[]> {
        return this.http.get<Propietario[]>(this.apiUrl);
    } 

    // Obtener por Id

    obtenerPorId(id: number): Observable<Propietario>{
        return this.http.get<Propietario>(`${this.apiUrl}/${id}`);
    }

    // Registrar propietario

    registrar(propietario: PropietariosCreate): Observable<Propietario>{
        return this.http.post<Propietario>(this.apiUrl, propietario);
    }

    //Actualizar propietario
    actualizar(id: number, propietario: PropietariosCreate): Observable<void>{
        return this.http.put<void>(`${this.apiUrl}/${id}`,propietario);
    }

    //eliminar propietario

    eliminar(id: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}

