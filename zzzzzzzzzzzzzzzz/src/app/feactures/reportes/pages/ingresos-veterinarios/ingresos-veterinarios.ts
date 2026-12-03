import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { ReporteServices } from '../../services/reporte-services';
import { ReporteIngresosModel } from '../../models/reporte-ingresos.model';

@Component({
  selector: 'app-reporte-ingresos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './ingresos-veterinarios.html',
  styleUrl: './ingresos-veterinarios.css'
})
export class ReporteIngresos {

  reporte: ReporteIngresosModel | null = null;

  inicio = '';
  fin = '';

  cargando = false;
  mensajeError = '';

  constructor(
    private reporteServices: ReporteServices
  ) {}

  generarReporte(): void {

    // Esperar hasta que ambas fechas estén seleccionadas
    if (!this.inicio || !this.fin) {
      return;
    }

    // Validar las fechas
    if (this.inicio > this.fin) {
      this.reporte = null;
      this.mensajeError =
        'La fecha inicial no puede ser mayor que la final.';
      return;
    }

    // Evitar solicitudes simultáneas
    if (this.cargando) {
      return;
    }

    this.cargando = true;
    this.mensajeError = '';
    this.reporte = null;

    this.reporteServices
      .obtenerIngresosVeterinarios(this.inicio, this.fin)
      .pipe(
        finalize(() => {
          this.cargando = false;
        })
      )
      .subscribe({
        next: (respuesta) => {
          this.reporte = respuesta;
        },
        error: (error) => {
          console.error('Error al obtener reporte:', error);

          this.mensajeError =
            error.error?.mensaje ||
            'No se pudo generar el reporte de ingresos.';
        }
      });
  }
}
