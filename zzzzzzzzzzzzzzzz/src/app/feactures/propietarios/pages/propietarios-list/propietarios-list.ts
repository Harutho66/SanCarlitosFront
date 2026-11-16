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
import { propietariosServices } from '../../services/propietario-services';
import { Propietario } from '../../models/propietario';

@Component({
  selector: 'app-propietarios-list',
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
  templateUrl: './propietarios-list.html',
  styleUrl: './propietarios-list.css',
})
export class PropietariosList {

  private fb = inject(FormBuilder);
  private servicio = inject(propietariosServices);
  private snackBar = inject(MatSnackBar);

  propietarios: Propietario[] = [];

  columnas: string[] = [
    'id',
    'nombre',
    'apellido',
    'celular',
    'direccion',
    'correo',
    'fechaRegistro',
    'acciones'
  ];

  mostrarFormulario: boolean = false;
  editando: boolean = false;
  propietarioId: number | null = null;
  cargando: boolean = false;

  ngOnInit(): void {
    this.listarPropietario();
  }
// LISTAR
  listarPropietario(): void {
    this.cargando = true;
    this.servicio.listar().subscribe({
      next: (r) => {
        this.propietarios = r;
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



