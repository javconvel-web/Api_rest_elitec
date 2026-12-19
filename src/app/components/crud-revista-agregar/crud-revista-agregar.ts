import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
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
  selector: 'app-crud-revista-agregar',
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
  templateUrl: './crud-revista-agregar.html',
  styleUrl: './crud-revista-agregar.css',
})
export class CrudRevistaAgregar implements OnInit {
  forms: FormGroup;
  listaTipoRevista: Datacatalogo[] = [];
  listaPais: Pais[] = [];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private revistaService: RevistaService,
    private dialogRef: MatDialogRef<CrudRevistaAgregar>
  ) {
    this.forms = this.fb.group({
      nombre: ['', Validators.required],
      fechaCreacion: ['', Validators.required],
      tipoRevista: ['-1', Validators.min(1)],
      pais: ['-1', Validators.min(1)],
    });
  }

  ngOnInit(): void {
    this.utilService.listaTipoLibroRevista().subscribe(data => (this.listaTipoRevista = data));
    this.utilService.listaPaises().subscribe(data => (this.listaPais = data));
  }

  
  registrarRevista(): void {
    if (this.forms.invalid) {
      return;
    }

    const obj: Revista = {
      idRevista: 0,
      nombre: this.forms.value.nombre,
      fechaCreacion: this.forms.value.fechaCreacion,
      estado: 1,
      pais: { idPais: Number(this.forms.value.pais) } as Pais,
      tipoRevista: { idDataCatalogo: Number(this.forms.value.tipoRevista) } as Datacatalogo,
    };

    this.revistaService.registraRevista(obj).subscribe({
      next: (data: any) => {
        Swal.fire({
          title: 'Registro',
          text: data?.mensaje || 'Revista registrada correctamente',
          icon: 'success',
        });
        this.dialogRef.close(1);
      },
      error: (err: any) => {
        console.error('Error al registrar revista:', err);
        Swal.fire({
          title: 'Error',
          text: err?.error?.mensaje || 'No se pudo registrar la revista',
          icon: 'error',
        });
      },
    });
  }
}