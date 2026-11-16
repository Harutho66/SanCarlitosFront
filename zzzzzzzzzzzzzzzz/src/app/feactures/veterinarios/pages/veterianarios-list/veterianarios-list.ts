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
import { veterinarioServices } from '../../services/veterinario-services';
import { Veterinario } from '../../models/veterinario';

@Component({
  selector: 'app-veterinarios-list',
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
  templateUrl: './veterianarios-list.html',
  styleUrl: './veterianarios-list.css',
})
export class VeterinariosList {

  private fb = inject(FormBuilder);
  private servicio = inject(veterinarioServices);
  private snackBar = inject(MatSnackBar);

  veterinarios: Veterinario[] = [];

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
        this.veterinarios = r;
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
  // MENSAJES
  mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'

    });

  }
}



