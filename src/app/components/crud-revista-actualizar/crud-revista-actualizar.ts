import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

import { Datacatalogo } from '../../models/datacatalogo';
import { Pais } from '../../models/pais';
import { Revista } from '../../models/revista';
import { UtilService } from '../../services/util-service';
import { RevistaService } from '../../services/revista-service';


@Component({
  selector: 'app-crud-revista-actualizar',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './crud-revista-actualizar.html',
  styleUrl: './crud-revista-actualizar.css',
})
export class CrudRevistaActualizar implements OnInit {
  forms: FormGroup;
  listaTipoRevista: Datacatalogo[] = [];
  listaPais: Pais[] = [];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private revistaService: RevistaService,
    private dialogRef: MatDialogRef<CrudRevistaActualizar>,
    @Inject(MAT_DIALOG_DATA) public data: Revista
  ) {
    const fechaFormateada = this.formatearFechaInput(data?.fechaCreacion);

    this.forms = this.fb.group({
      nombre: [data?.nombre ?? '', Validators.required],
      fechaCreacion: [fechaFormateada, Validators.required],
      tipoRevista: [data?.tipoRevista?.idDataCatalogo ?? '-1', Validators.min(1)],
      pais: [data?.pais?.idPais ?? '-1', Validators.min(1)],
      estado: [data?.estado !== undefined ? String(data.estado) : '-1', Validators.required],
    });
  }

  ngOnInit(): void {
    this.utilService.listaTipoLibroRevista().subscribe(data => (this.listaTipoRevista = data));
    this.utilService.listaPaises().subscribe(data => (this.listaPais = data));
  }

  private formatearFechaInput(fecha: Date | string | undefined): string {
    if (!fecha) return '';
    const dateObj = new Date(fecha);
    if (isNaN(dateObj.getTime())) {
      return String(fecha).slice(0, 10);
    }
    return dateObj.toISOString().slice(0, 10);
  }

  actualizarRevista(): void {
    if (this.forms.invalid) {
      return;
    }

    const obj: Revista = {
      idRevista: this.data.idRevista,
      nombre: this.forms.value.nombre,
      fechaCreacion: this.forms.value.fechaCreacion,
      estado: Number(this.forms.value.estado),
      pais: { idPais: Number(this.forms.value.pais) } as Pais,
      tipoRevista: { idDataCatalogo: Number(this.forms.value.tipoRevista) } as Datacatalogo,
    };

    this.revistaService.actualizarRevista(this.data.idRevista, obj).subscribe({
      next: res => {
        Swal.fire({
          title: 'Actualización',
          text: res.mensaje || 'Revista actualizada correctamente',
          icon: 'success',
        });
        this.dialogRef.close(1);
      },
      error: err => {
        console.error('Error al actualizar revista:', err);
        Swal.fire({
          title: 'Error',
          text: 'No se pudo actualizar la revista',
          icon: 'error',
        });
      },
    });
  }
}