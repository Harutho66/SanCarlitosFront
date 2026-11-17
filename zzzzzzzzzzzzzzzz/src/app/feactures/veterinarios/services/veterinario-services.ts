import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Veterinario } from '../models/veterinario';


@Service()
export class VeterinarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/veterinarios`;

    //Registrar Veterinario
    
    listar(): Observable<Veterinario[]> {
        return this.http.get<Veterinario[]>(this.apiUrl);
    } 

    // Obtener por Id

    obtenerPorId(id: number): Observable<Veterinario>{
        return this.http.get<Veterinario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Veterinario

    registrar(veterinario: Omit<Veterinario, 'id'>): Observable<Veterinario> {
    return this.http.post<Veterinario>(this.apiUrl, veterinario);

    }

    //Actualizar Veterinario
      actualizar(id: number, veterinario: Omit<Veterinario, 'id'>): Observable<Veterinario> {
    return this.http.put<Veterinario>(`${this.apiUrl}/${id}`, veterinario);

    }

    //eliminar Veterinario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}
