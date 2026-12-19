
import { Component, ViewChild, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

import { Autor } from '../../models/autor';
import { Pais } from '../../models/pais';
import { Datacatalogo } from '../../models/datacatalogo';
import { UtilService } from '../../services/util-service';
import { AutorService } from '../../services/autor-service';

import { CrudAutorAgregar } from '../crud-autor-agregar/crud-autor-agregar';
import { CrudAutorActualizar } from '../crud-autor-actualizar/crud-autor-actualizar';

@Component({
  selector: 'app-crud-autor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatDialogModule,
    MatToolbarModule
  ],
  templateUrl: './crud-autor.html',
  styleUrl: './crud-autor.css'
})
export class CrudAutorComponent implements OnInit {

  forms: FormGroup;
  listaPais: Pais[] = [];
  listaGrado: Datacatalogo[] = [];
  dataSource: any;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  displayedColumns = [
    'codigo',
    'nombres',
    'apellidos',
    'fechaNacimiento',
    'telefono',
    'pais',
    'grado',
    'estado',
    'acciones'
  ];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private autorService: AutorService,
    private dialogService: MatDialog
  ) {
    this.forms = this.fb.group({
      nombres: [''],
      apellidos: [''],
      pais: ['-1'],
      grado: ['-1'],
      estado: ['-1']
    });
  }

  ngOnInit(): void {
    this.utilService.listaPaises().subscribe(data => {
      this.listaPais = data;
    });

    this.utilService.listaGrados().subscribe(data => {
      this.listaGrado = data;
    });

    this.consultaAutor();
  }

  consultaAutor(): void {
    this.autorService.consultaAutor(
      this.forms.value.nombres,
      this.forms.value.apellidos,
      this.forms.value.pais,
      this.forms.value.grado,
      this.forms.value.estado
    ).subscribe({
      next: (data: Autor[]) => {
        this.dataSource = new MatTableDataSource<Autor>(data);
        this.dataSource.paginator = this.paginator;
      },
      error: (err: unknown) => {
        console.error('Error en consultaAutor:', err);
      }
    });
  }

  openDialogRegistrar(): void {
    const dialogRef = this.dialogService.open(CrudAutorAgregar, {
      width: '550px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.consultaAutor();
      }
    });
  }

  openDialogActualizar(obj: Autor): void {
    const dialogRef = this.dialogService.open(CrudAutorActualizar, {
      width: '550px',
      data: obj
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.consultaAutor();
      }
    });
  }

  eliminaAutor(obj: Autor): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Luego de eliminar no se podrá revertir',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, ¡elimina!'
    }).then(result => {
      if (result.isConfirmed) {
        this.autorService.eliminarAutor(obj.idAutor).subscribe({
          next: () => {
            this.consultaAutor();
            Swal.fire({
              title: 'Eliminación',
              text: 'Autor eliminado correctamente',
              icon: 'success'
            });
          },
          error: () => {
            Swal.fire('Error', 'No se pudo eliminar el autor', 'error');
          }
        });
      }
    });
  }

  updateEstado(obj: Autor): void {
    const estadoAnterior = obj.estado;
    obj.estado = obj.estado === 1 ? 0 : 1;

    this.autorService.actualizarAutor(obj.idAutor, obj).subscribe({
      next: () => {
        this.consultaAutor();
      },
      error: () => {
        obj.estado = estadoAnterior;
        Swal.fire('Error', 'No se pudo actualizar el estado', 'error');
      }
    });
  }
}
