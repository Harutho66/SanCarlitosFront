import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Veterinario } from '../models/veterinario';
import { VeterinarioCreate } from '../models/veterinario-create';

@Service()
export class veterinarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/propietarios`;

    //Listar propietarios
    
    listar(): Observable<Veterinario[]> {
        return this.http.get<Veterinario[]>(this.apiUrl);
    } 

    // Obtener por Id

    obtenerPorId(id: number): Observable<Veterinario>{
        return this.http.get<Veterinario>(`${this.apiUrl}/${id}`);
    }

    // Registrar propietario

    registrar(propietario: VeterinarioCreate): Observable<Veterinario>{
        return this.http.post<Veterinario>(this.apiUrl, propietario);
    }

    //Actualizar propietario
    actualizar(id: number, propietario: VeterinarioCreate): Observable<void>{
        return this.http.put<void>(`${this.apiUrl}/${id}`,propietario);
    }

    //eliminar propietario

    eliminar(id: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}


