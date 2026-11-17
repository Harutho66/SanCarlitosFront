import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Service()
export class UsuarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/usuarios`;

    //Registrar Usuario

    listar(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }

    // Obtener por Id

    obtenerPorId(id: number): Observable<Usuario>{
        return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Usuario

    registrar(usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);

    }

    //Actualizar Usuario
      actualizar(id: number, usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario);

    }

    //eliminar Usuario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}

