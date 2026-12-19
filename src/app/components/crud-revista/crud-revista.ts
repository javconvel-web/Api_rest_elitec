import { Component, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatOptionModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

import { Datacatalogo } from '../../models/datacatalogo';
import { Pais } from '../../models/pais';
import { Revista } from '../../models/revista';
import { CrudRevistaAgregar } from '../crud-revista-agregar/crud-revista-agregar';
import { CrudRevistaActualizar } from '../crud-revista-actualizar/crud-revista-actualizar';
import { UtilService } from '../../services/util-service';
import { RevistaService } from '../../services/revista-service';
@Component({
  selector: 'app-crud-revista',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatCheckboxModule,
    MatTableModule,
    MatPaginatorModule,
    MatIcon
  ],
  templateUrl: './crud-revista.html',
  styleUrl: './crud-revista.css',
})
export class CrudRevista implements OnInit {
  forms: FormGroup;
  listaTipoRevista: Datacatalogo[] = [];
  listaPais: Pais[] = [];

  // Datos para la Grilla
  dataSource: any;

  // Clase para la paginacion
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  // Cabecera
  displayedColumns = ['codigo', 'nombre', 'fechaCreacion', 'pais', 'tipoRevista', 'estado', 'acciones'];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private revistaService: RevistaService,
    private dialogService: MatDialog
  ) {
    this.forms = this.fb.group({
      nombre: [''],
      fechaCreacion: [''],
      tipoRevista: ['-1'],
      pais: ['-1'],
      estado: ['-1'],
    });
    console.log('>>>> constructor >> 1');
  }

  ngOnInit(): void {
    console.log('>>>> ngOnInit >> 2');
    this.utilService.listaTipoLibroRevista().subscribe(data => (this.listaTipoRevista = data));
    this.utilService.listaPaises().subscribe(data => (this.listaPais = data));
    this.consultaRevista();
  }

 consultaRevista() {
    console.log('>>> consultaRevista >> 3');

    this.revistaService
      .consultaRevista(
        this.forms.value.nombre,
        this.forms.value.fechaCreacion,
        this.forms.value.pais,
        this.forms.value.tipoRevista,
        this.forms.value.estado
      )
      .subscribe({
        next: (data: Revista[]) => {
          console.log('>>> consultaRevista >> 4', data);

          this.dataSource = new MatTableDataSource<Revista>(data);
          this.dataSource.paginator = this.paginator;
        },
        error: (err: unknown) => {
          console.error('>>> error en consultaRevista >>', err);
        }
      });
  }

  eliminaRevista(obj: Revista) {
    Swal.fire({
      title: '¿Estás Seguro?',
      text: 'Luego de eliminar no se podrá revertir',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, ¡elimina!',
    }).then(result => {
      if (result.isConfirmed) {
        this.revistaService.eliminarRevista(obj.idRevista || 0).subscribe(data => {
          this.consultaRevista();
          Swal.fire({ title: 'Eliminación', text: data.mensaje, icon: 'success' });
        });
      }
    });
  }

  updateEstado(obj: Revista) {
    console.log('>>> updateEstado [ini]');
    console.log('obj: ', obj);
    obj.estado = obj.estado == 1 ? 0 : 1;
    this.revistaService.actualizarRevista(obj.idRevista || 0, obj).subscribe(() => {
      this.consultaRevista();
    });
    console.log('>>> updateEstado [fin]');
  }

openDialogRegistrar() {
    console.log('>>> openDialogRegistrar [ini]');
    const dialogRef = this.dialogService.open(CrudRevistaAgregar, {
      width: '650px',
      maxWidth: '95vw',
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed with result:', result);
      if (result) {
        this.consultaRevista();
      }
    });
    console.log('>>> openDialogRegistrar [fin]');
  }

  openDialogActualizar(obj: Revista) {
    console.log('>>> openDialogActualizar [ini]');
    console.log('obj: ', obj);
    const dialogRef = this.dialogService.open(CrudRevistaActualizar, { data: obj });
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed with result:', result);
      this.consultaRevista();
    });
    console.log('>>> openDialogActualizar [fin]');
  }
}