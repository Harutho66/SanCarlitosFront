import { Component, inject } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MascotasService } from '../../services/mascotas';
import { Mascota } from '../../models/mascota';

@Component({
  selector: 'app-mascotas-list',
  imports: [
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './mascotas-list.html',
  styleUrl: './mascotas-list.css',
})
export class MascotasList {

  private fb = inject(FormBuilder);
  private servicio = inject(MascotasService);
  private snackBar = inject(MatSnackBar);

  mascotas: Mascota[] = [];

  columnas: string[] = [
    'id',
    'nombre',
    'especie',
    'raza',
    'sexo',
    'propietarioId',
    'acciones'
  ];

  mostrarFormulario: boolean = false;
  editando: boolean = false;
  mascotaId: number | null = null;
  cargando: boolean = false;

  ngOnInit(): void {
    this.listarMascotas();
  }
// LISTAR
  listarMascotas(): void {
    this.cargando = true;
    this.servicio.listar().subscribe({
      next: (r) => {
        this.mascotas = r;
        console.log(r)
        this.cargando = false;
      },
      error: (error) => {
        console.error(error);
        this.cargando = false;
        this.mostrarMensaje('Error al cargar las mascotas');
      }
    });
  }

  // ELIMINAR
eliminar(mascota: Mascota): void {

  const confirmar = window.confirm(
    `¿Estás seguro de eliminar a ${mascota.nombre}?`
  );

  if (confirmar) {

    this.servicio.eliminar(mascota.id).subscribe({
      next: () => {
        this.mostrarMensaje('Mascota eliminada correctamente');
        this.listarMascotas();
      },
      error: (error) => {
        console.error(error);
        this.mostrarMensaje('Error al eliminar la mascota');
      }
    });

  }

}
  // MENSAJES
  mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'

    });

  }
}


