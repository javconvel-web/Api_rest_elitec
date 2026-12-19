
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

import { Autor } from '../../models/autor';
import { Datacatalogo } from '../../models/datacatalogo';
import { Pais } from '../../models/pais';
import { UtilService } from '../../services/util-service';
import { AutorService } from '../../services/autor-service';

@Component({
  selector: 'app-crud-autor-actualizar',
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
  templateUrl: './crud-autor-actualizar.html',
  styleUrl: './crud-autor-actualizar.css',
})
export class CrudAutorActualizar implements OnInit {

  forms: FormGroup;
  listaPais: Pais[] = [];
  listaGrado: Datacatalogo[] = [];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private autorService: AutorService,
    private dialogRef: MatDialogRef<CrudAutorActualizar>,
    @Inject(MAT_DIALOG_DATA) public autor: Autor
  ) {
    this.forms = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      telefono: ['', Validators.required],
      pais: ['-1', Validators.min(1)],
      grado: ['-1', Validators.min(1)],
    });
  }

  ngOnInit(): void {
    this.utilService.listaPaises().subscribe(data => {
      this.listaPais = data;
    });

    this.utilService.listaGrados().subscribe(data => {
      this.listaGrado = data;
    });

    this.forms.patchValue({
      nombres: this.autor.nombres,
      apellidos: this.autor.apellidos,
      fechaNacimiento: this.autor.fechaNacimiento,
      telefono: this.autor.telefono,
      pais: String(this.autor.pais.idPais),
      grado: String(this.autor.grado.idDataCatalogo),
    });
  }

  actualizarAutor(): void {
    if (this.forms.invalid) {
      return;
    }

    const obj: Autor = {
      idAutor: this.autor.idAutor,
      nombres: this.forms.value.nombres,
      apellidos: this.forms.value.apellidos,
      fechaNacimiento: this.forms.value.fechaNacimiento,
      telefono: this.forms.value.telefono,
      estado: this.autor.estado,
      pais: {
        idPais: Number(this.forms.value.pais)
      } as Pais,
      grado: {
        idDataCatalogo: Number(this.forms.value.grado)
      } as Datacatalogo,
    };

    this.autorService.actualizarAutor(this.autor.idAutor, obj).subscribe({
      next: (data: any) => {
        Swal.fire({
          title: 'Actualización',
          text: data?.mensaje || 'Autor actualizado correctamente',
          icon: 'success',
        });
        this.dialogRef.close(1);
      },
      error: (err: any) => {
        console.error('Error al actualizar autor:', err);
        Swal.fire({
          title: 'Error',
          text: err?.error?.mensaje || 'No se pudo actualizar el autor',
          icon: 'error',
        });
      },
    });
  }
}
