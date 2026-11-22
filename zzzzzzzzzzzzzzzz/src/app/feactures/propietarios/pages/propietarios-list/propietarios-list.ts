import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Propietario } from '../../models/propietario';
import { PropietarioForm } from '../propietario-form/propietario-form';
import { ConfirmarDialog } from '../confirmar-dialog/confirmar-dialog';
import { PropietarioServices } from '../../services/propietario-services';



@Component({
  selector: 'app-propietarios-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './propietarios-list.html',
  styleUrl: './propietarios-list.css'
})
export class PropietariosList implements OnInit {

  private propietarioServices = inject(PropietarioServices);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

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

  dataSource = new MatTableDataSource<Propietario>([]);

  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 10;

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {

  const consulta = {
    pageNumber: this.paginaActual + 1,
    pageSize: this.tamanioPagina
  };

  this.propietarioServices.listarPaginado(consulta).subscribe({

    next: (respuesta) => {

      this.dataSource.data = respuesta.items;

      this.totalRegistros = respuesta.totalCount;

      this.paginaActual = respuesta.pageNumber - 1;

      this.tamanioPagina = respuesta.pageSize;

    },

    error: () => {
      this.mensaje('Error al cargar las mascotas');
    }

  });

}

  buscar(event: Event): void {

    const valor = (event.target as HTMLInputElement).value;

    this.dataSource.filter = valor.trim().toLowerCase();

  }

  cambiarPagina(event: PageEvent): void {

  this.paginaActual = event.pageIndex;

  this.tamanioPagina = event.pageSize;

  this.listar();

}

  nuevo(): void {

    const dialogRef = this.dialog.open(PropietarioForm, {
      width: '550px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.propietarioServices.registrar(resultado).subscribe({
          next: () => {
            this.mensaje('Propietario registrado correctamente');
            this.paginaActual = 0;
            this.listar();
          },
          error: () => {
            this.mensaje('Error al registrar el propietario');
          }
        });

      }

    });

  }

  editar(propietario: Propietario): void {

    const dialogRef = this.dialog.open(PropietarioForm, {
      width: '550px',
      disableClose: true,
      data: propietario
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.propietarioServices.actualizar(propietario.id, resultado).subscribe({
          next: () => {
            this.mensaje('Propietario actualizado correctamente');
            this.listar();
          },
          error: () => {
            this.mensaje('Error al actualizar el propietario');
          }
        });

      }

    });

  }

  eliminar(propietario: Propietario): void {

    const dialogRef = this.dialog.open(ConfirmarDialog, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(confirmado => {

      if (confirmado) {

        this.propietarioServices.eliminar(propietario.id).subscribe({
          next: () => {
            this.mensaje('Propietario eliminado correctamente');
            this.listar();
          },
          error: () => {
            this.mensaje('Error al eliminar la mascota');
          }
        });

      }

    });

  }

  private mensaje(texto: string): void {

    this.snackBar.open(texto, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });

  }

}
