import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { ReporteServices } from '../../services/reporte-services';

@Component({
  selector: 'app-agenda-diaria',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './agenda-diaria.html',
  styleUrl: './agenda-diaria.css'
})
export class AgendaDiaria implements OnInit {

  agenda: any = null;

  fecha = '';

  cargando = false;
  mensajeError = '';

  constructor(
    private reporteServices: ReporteServices
  ) {}

  ngOnInit(): void {
    this.fecha = this.formatearFecha(new Date());
    this.obtenerAgenda();
  }

  // OBTENER AGENDA DIARIA
  obtenerAgenda(): void {

    if (this.cargando) {
      return;
    }

    if (!this.fecha) {
      this.mensajeError = 'Debe seleccionar una fecha.';
      return;
    }

    this.cargando = true;
    this.mensajeError = '';
    this.agenda = null;

    this.reporteServices
      .obtenerAgendaDiaria(this.fecha)
      .pipe(
        finalize(() => {
          this.cargando = false;
        })
      )
      .subscribe({
        next: respuesta => {

          // FILTRAR SOLO VETERINARIOS CON CONSULTAS
          const veterinariosDelDia =
            (respuesta.veterinarios ?? []).filter(
              (v: any) => v.atenciones?.length > 0
            );

          // CALCULAR TOTAL DE CONSULTAS
          let totalConsultas = 0;
          let importeTotal = 0;

          veterinariosDelDia.forEach((v: any) => {

            totalConsultas += v.atenciones.length;

            importeTotal += Number(v.importeTotal) || 0;

          });

          // ACTUALIZAR AGENDA
          this.agenda = {
            ...respuesta,

            veterinarios: veterinariosDelDia,

            cantidadVeterinarios: veterinariosDelDia.length,

            totalConsultas: totalConsultas,

            importeTotalConsultas: importeTotal
          };

        },

        error: error => {

          console.error('Error al obtener agenda:', error);

          this.mensajeError =
            error.error?.mensaje ||
            'No se pudo obtener la agenda diaria.';
        }
      });
  }

  // FORMATEAR FECHA
  private formatearFecha(fecha: Date): string {

    const anio = fecha.getFullYear();

    const mes = String(fecha.getMonth() + 1).padStart(2, '0');

    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  }
}
