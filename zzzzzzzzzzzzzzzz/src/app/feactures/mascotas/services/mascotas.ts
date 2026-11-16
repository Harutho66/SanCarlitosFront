import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { MascotasList } from '../pages/mascotas-list/mascotas-list';
import { MascotaCreate } from '../models/mascota-create';

@Service()
export class MascotasService {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/mascotas`;

    //Registrar Mascotas
    
    listar(): Observable<Mascota[]> {
        return this.http.get<Mascota[]>(this.apiUrl);
    } 

    // Obtener por Id

    obtenerPorId(id: number): Observable<Mascota>{
        return this.http.get<Mascota>(`${this.apiUrl}/${id}`);
    }

    // Registrar Mascota

    registrar(mascota: Omit<Mascota, 'id'>): Observable<Mascota> {
    return this.http.post<Mascota>(this.apiUrl, mascota);

    }

    //Actualizar Mascota
      actualizar(id: number, mascota: Omit<Mascota, 'id'>): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.apiUrl}/${id}`, mascota);

    }

    //eliminar Mascota

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}
