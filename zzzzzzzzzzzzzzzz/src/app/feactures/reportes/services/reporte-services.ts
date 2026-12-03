import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environmen';


@Injectable({
  providedIn: 'root'
})
export class ReporteServices {

  private apiUrl = `${environment.apiUrl}/reportes`;

  constructor(private http: HttpClient) {}

  // REPORTE DE INGRESOS POR VETERINARIO
  obtenerIngresosVeterinarios(
    inicio: string,
    fin: string
  ): Observable<any> {

    const params = new HttpParams()
      .set('inicio', inicio)
      .set('fin', fin);

    return this.http.get<any>(
      `${this.apiUrl}/ingresos-veterinarios`,
      { params }
    );
  }

  // REPORTE DE INGRESOS PAGINADO
  obtenerIngresosVeterinariosPaginado(
    inicio: string,
    fin: string,
    pageNumber: number,
    pageSize: number
  ): Observable<any> {

    const params = new HttpParams()
      .set('inicio', inicio)
      .set('fin', fin)
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<any>(
      `${this.apiUrl}/ingresos-veterinarios/paginado`,
      { params }
    );
  }

  // AGENDA DIARIA
  obtenerAgendaDiaria(fecha?: string): Observable<any> {

    let params = new HttpParams();

    if (fecha) {
      params = params.set('fecha', fecha);
    }

    return this.http.get<any>(
      `${this.apiUrl}/agenda-diaria`,
      { params }
    );
  }
}
