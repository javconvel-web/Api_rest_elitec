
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

import { Autor } from '../../models/autor';
import { Datacatalogo } from '../../models/datacatalogo';
import { Pais } from '../../models/pais';
import { UtilService } from '../../services/util-service';
import { AutorService } from '../../services/autor-service';

@Component({
  selector: 'app-crud-autor-agregar',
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
  templateUrl: './crud-autor-agregar.html',
  styleUrl: './crud-autor-agregar.css',
})
export class CrudAutorAgregar implements OnInit {

  forms: FormGroup;
  listaPais: Pais[] = [];
  listaGrado: Datacatalogo[] = [];

  constructor(
    private fb: FormBuilder,
    private utilService: UtilService,
    private autorService: AutorService,
    private dialogRef: MatDialogRef<CrudAutorAgregar>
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
  }

  registrarAutor(): void {
    if (this.forms.invalid) {
      return;
    }

    const obj: Autor = {
      idAutor: 0,
      nombres: this.forms.value.nombres,
      apellidos: this.forms.value.apellidos,
      fechaNacimiento: this.forms.value.fechaNacimiento,
      telefono: this.forms.value.telefono,
      estado: 1,
      pais: {
        idPais: Number(this.forms.value.pais)
      } as Pais,
      grado: {
        idDataCatalogo: Number(this.forms.value.grado)
      } as Datacatalogo,
    };

    this.autorService.insertarAutor(obj).subscribe({
      next: (data: any) => {
        Swal.fire({
          title: 'Registro',
          text: data?.mensaje || 'Autor registrado correctamente',
          icon: 'success',
        });
        this.dialogRef.close(1);
      },
      error: (err: any) => {
        console.error('Error al registrar autor:', err);
        Swal.fire({
          title: 'Error',
          text: err?.error?.mensaje || 'No se pudo registrar el autor',
          icon: 'error',
        });
      },
    });
  }
}
