import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TratamientoServices } from '../../../tratamientos/services/tratamiento-services';
import { Tratamiento } from '../../../tratamientos/models/tratamiento';



interface DialogData {
  consultaId: number;
  motivo: string;
  mascotaNombre: string;
}

@Component({
  selector: 'app-tratamientos-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './tratamientos-dialog.html'
})
export class TratamientosDialog  implements OnInit {

  private tratamientoService = inject(TratamientoServices);

  tratamientos: Tratamiento[] = [];

  cargando = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  ngOnInit(): void {

    this.obtenerTratamientos();

  }

  obtenerTratamientos(): void {

    this.cargando = true;

    this.tratamientoService
      .obtenerPorConsulta(this.data.consultaId)
      .subscribe({

        next: (respuesta) => {

          this.tratamientos = respuesta;

          this.cargando = false;

        },

        error: () => {

          this.cargando = false;

        }

      });

  }

}

