import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { CursosService } from '../../services/cursos.service';
import { ICursos } from '../../interfaces/i-cursos';

@Component({
  selector: 'app-nuevo-curso',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-curso.html',
  styleUrls: ['./nuevo-curso.css']
})
export class NuevoCursoComponent implements OnInit {

  tituloFormulario = "Registro de nuevo Curso";
  id: number = 0;
  editar: boolean = false;

  cursoForm: FormGroup = new FormGroup({
    nombres: new FormControl('', [Validators.required, Validators.minLength(3)]),
    descripcion: new FormControl('', [Validators.required, Validators.minLength(5)]),
    fechaInicio: new FormControl('', [Validators.required]),
    fechaFin: new FormControl('', [Validators.required]),
  });

  constructor(
    private cursosService: CursosService,
    private router: Router,
    private parametros: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Detectar si es edición
    this.parametros.params.subscribe((parametros) => {
      if (parametros['parametro']) {
        this.tituloFormulario = "Actualizar datos del Curso";
        this.id = parametros['parametro'];
        this.editar = true;

        // Obtener datos del curso
        this.cursosService.getCurso(this.id).subscribe((curso: ICursos) => {
          this.cursoForm.patchValue(curso);
        });
      } else {
        this.cursoForm.reset();
      }
    });
  }

  guardarCurso() {
    if (this.cursoForm.invalid) {
      this.cursoForm.markAllAsTouched();
      return;
    }

    Swal.fire({
      title: 'Desea guardar los Datos del Curso?',
      showDenyButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: 'Cancelar',
      icon: 'question',
    }).then((result: { isConfirmed: boolean; isDenied: boolean }) => {
      const curso = this.cursoForm.value;

      if (result.isConfirmed) {
        if (this.editar) {
          curso.id = this.id;
          this.cursosService.putCurso(curso).subscribe((res: ICursos) => {
            if (!res) Swal.fire('Cursos', 'Error al guardar', 'error');
            else Swal.fire('Cursos', 'Se guardó con éxito', 'success');
            this.cursoForm.reset();
            this.router.navigate(['admin/cursos']);
          });
        } else {
          this.cursosService.postCurso(curso).subscribe((res: ICursos) => {
            Swal.fire('Cursos', 'Se guardó con éxito', 'success');
            this.cursoForm.reset();
            this.router.navigate(['admin/cursos']);
          });
        }
      } else if (result.isDenied) {
        Swal.fire('Cursos', 'El usuario canceló la operación', 'info');
      }
    });
  }

  cancelar() {
    this.router.navigate(['admin/cursos']);
  }
}

