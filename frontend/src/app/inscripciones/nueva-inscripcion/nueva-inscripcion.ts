import { NgForOf, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { InscripcionesService } from '../../services/inscripciones.service';
import { EstudiantesService } from '../../services/estudiantes.service';
import { CursosService } from '../../services/cursos.service';

@Component({
  selector: 'app-nuevo-inscripcion',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, NgIf, NgForOf],
  templateUrl: './nueva-inscripcion.html',
  styleUrls: ['./nueva-inscripcion.css']
})
export class NuevoInscripcionComponent implements OnInit {
  tituloFormulario = "Registro de nueva inscripción";
  id: number = 0;
  editar: boolean = false;
  listaEstudiantes: any[] = [];
  listaCursos: any[] = [];

  inscripcionForm: FormGroup = new FormGroup({});

  constructor(
    private inscripcionesService: InscripcionesService,
    private estudiantesService: EstudiantesService,
    private cursosService: CursosService,
    private router: Router,
    private parametros: ActivatedRoute
  ) {
    this.inscripcionForm = new FormGroup({
      estudianteId: new FormControl('', [Validators.required]),
      cursoId: new FormControl('', [Validators.required])
    });

    this.parametros.params.subscribe((parametros) => {
      if (parametros['parametro']) {
        this.tituloFormulario = "Actualizar inscripción";
        this.id = parametros['parametro'];
        this.editar = true;
        this.inscripcionesService.unInscripcion(this.id).subscribe((inscripcion) => {
          this.inscripcionForm.patchValue(inscripcion);
        });
      } else {
        this.inscripcionForm.reset();
      }
    });
  }

  ngOnInit(): void {
    this.estudiantesService.getEstudiantes().subscribe((estudiantes) => this.listaEstudiantes = estudiantes);
    this.cursosService.getCursos().subscribe((cursos) => this.listaCursos = cursos);
  }

  guardarInscripcion() {
    if (this.inscripcionForm.invalid) {
      console.log("Formulario inválido");
      this.inscripcionForm.markAllAsTouched();
      return;
    }

    Swal.fire({
      title: 'Desea guardar la información de la inscripción?',
      showDenyButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: 'Cancelar',
      icon: 'question',
    }).then((result: any) => {
      if (result.isConfirmed) {
        const inscripcion = this.inscripcionForm.value;
        if (this.editar) {
          inscripcion.id = this.id;
          this.inscripcionesService.putInscripcion(inscripcion).subscribe((res) => {
            if (!res) Swal.fire('Inscripciones', 'Error al guardar', 'error');
            else Swal.fire('Inscripciones', 'Se guardó con éxito', 'success');
            this.inscripcionForm.reset();
            this.router.navigate(['admin/inscripciones']);
          });
        } else {
          this.inscripcionesService.postInscripcion(inscripcion).subscribe(() => {
            Swal.fire('Inscripciones', 'Se guardó con éxito', 'success');
            this.inscripcionForm.reset();
            this.router.navigate(['admin/inscripciones']);
          });
        }
      } else if (result.isDenied) {
        Swal.fire('Inscripciones', 'El usuario canceló la operación', 'info');
      }
    });
  }

  cancelar() {
    this.router.navigate(['admin/inscripciones']);
  }
}
