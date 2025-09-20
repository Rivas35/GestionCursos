import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { EstudiantesService } from './../../services/estudiantes.service';
import { Iestudiante } from '../../interfaces/iestudiante';

@Component({
  selector: 'app-nuevo-estudiante',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-estudiante.html',
  styleUrls: ['./nuevo-estudiante.css']
})
export class NuevoEstudianteComponent implements OnInit {

  tituloFormulario = "Registro de nuevo Estudiante";
  id: number = 0;
  editar: boolean = false;

  estudianteForm: FormGroup = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    apellidos: new FormControl('', [Validators.required, Validators.minLength(3)]), // <- cambio
    email: new FormControl('', [Validators.required, Validators.email]),
    fechaNacimiento: new FormControl('', [Validators.required]),
  });


  constructor(
    private estudiantesService: EstudiantesService,
    private router: Router,
    private parametros: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Detectar si es edición
    this.parametros.params.subscribe((parametros) => {
      if (parametros['parametro']) {
        this.tituloFormulario = "Actualizar datos del Estudiante";
        this.id = parametros['parametro'];
        this.editar = true;

        // Obtener datos del estudiante
        this.estudiantesService.getEstudiante(this.id).subscribe((estudiante: Iestudiante) => {
          this.estudianteForm.patchValue(estudiante);
        });
      } else {
        this.estudianteForm.reset();
      }
    });
  }

  guardarEstudiante() {
    if (this.estudianteForm.invalid) {
      this.estudianteForm.markAllAsTouched(); // Mostrar errores
      return;
    }

    Swal.fire({
      title: 'Desea guardar los Datos del Estudiante?',
      showDenyButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: 'Cancelar',
      icon: 'question',
    }).then((result: { isConfirmed: boolean; isDenied: boolean }) => {
      const estudiante = this.estudianteForm.value;

      if (result.isConfirmed) {
        if (this.editar) {
          estudiante.id = this.id;
          this.estudiantesService.putEstudiante(estudiante).subscribe((res: Iestudiante) => {
            if (!res) Swal.fire('Estudiantes', 'Error al guardar', 'error');
            else Swal.fire('Estudiantes', 'Se guardó con éxito', 'success');
            this.estudianteForm.reset();
            this.router.navigate(['admin/estudiantes']);
          });
        } else {
          this.estudiantesService.postEstudiante(estudiante).subscribe((res: Iestudiante) => {
            Swal.fire('Estudiantes', 'Se guardó con éxito', 'success');
            this.estudianteForm.reset();
            this.router.navigate(['admin/estudiantes']);
          });
        }
      } else if (result.isDenied) {
        Swal.fire('Estudiantes', 'El usuario canceló la operación', 'info');
      }
    });
  }

  cancelar() {
    this.router.navigate(['admin/estudiantes']);
  }

}


