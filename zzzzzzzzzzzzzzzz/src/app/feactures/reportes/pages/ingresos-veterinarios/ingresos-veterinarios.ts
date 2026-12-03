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

    // VETERINARIO SELECCIONADO
  veterinarioSeleccionado: any = null;

  // FOTOS DE LOS VETERINARIOS
  fotosVeterinarios: { [id: number]: string } = {};

    // SELECCIONAR VETERINARIO
  seleccionarVeterinario(veterinario: any): void {
    this.veterinarioSeleccionado = veterinario;
  }

  // CAMBIAR FOTO DEL VETERINARIO
  cambiarFoto(event: Event, veterinarioId: number): void {
    const archivo = (event.target as HTMLInputElement).files?.[0];

    if (!archivo) {
      return;
    }

    if (!archivo.type.startsWith('image/')) {
      this.mensajeError = 'Selecciona un archivo de imagen válido.';
      return;
    }

    const lector = new FileReader();

    lector.onload = () => {
      this.fotosVeterinarios[veterinarioId] = lector.result as string;
    };

    lector.readAsDataURL(archivo);
  }

  constructor(
    private reporteServices: ReporteServices
  ) {}

  // GENERAR REPORTE
  generarReporte(): void {

    if (!this.inicio || !this.fin) {
      return;
    }

    if (this.inicio > this.fin) {
      this.reporte = null;
      this.mensajeError =
        'La fecha inicial no puede ser mayor que la final.';
      return;
    }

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

  // OBTENER EL MAYOR INGRESO
  get ingresoMaximo(): number {

    if (!this.reporte?.veterinarios.length) {
      return 0;
    }

    return Math.max(
      ...this.reporte.veterinarios.map(v => v.ingresoTotal)
    );
  }

  // CALCULAR ALTURA DE LAS BARRAS
  alturaBarra(ingreso: number): number {

    if (this.ingresoMaximo === 0) {
      return 0;
    }

    return (ingreso / this.ingresoMaximo) * 100;
  }

  // CALCULAR PORCENTAJE DE CADA VETERINARIO
  porcentajeVeterinario(ingreso: number): number {

    const total = this.reporte?.resumenGeneral.ingresoTotal ?? 0;

    if (total === 0) {
      return 0;
    }

    return (ingreso / total) * 100;
  }

  // GENERAR DISTRIBUCIÓN PARA EL GRÁFICO CIRCULAR
  get gradienteDistribucion(): string {

    const veterinarios = this.reporte?.veterinarios ?? [];

    const colores = [
      '#1684ce',
      '#36a875',
      '#7658bd',
      '#0ca3aa',
      '#e6a23c',
      '#e46c87'
    ];

    const total = veterinarios.reduce(
      (suma, v) => suma + v.ingresoTotal,
      0
    );

    if (total === 0) {
      return 'conic-gradient(#e5e7eb 0% 100%)';
    }

    let acumulado = 0;

    const segmentos = veterinarios.map((v, i) => {

      const porcentaje = (v.ingresoTotal / total) * 100;

      const inicio = acumulado;
      acumulado += porcentaje;

      return `${colores[i % colores.length]} ${inicio}% ${acumulado}%`;

    });

    return `conic-gradient(${segmentos.join(', ')})`;
  }

  // COLOR DE CADA VETERINARIO
  colorVeterinario(indice: number): string {

    const colores = [
      '#1684ce',
      '#36a875',
      '#7658bd',
      '#0ca3aa',
      '#e6a23c',
      '#e46c87'
    ];

    return colores[indice % colores.length];
  }
}
