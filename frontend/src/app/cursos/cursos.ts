import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // <--- IMPORTAR
import Swal from 'sweetalert2';
import { ICursos } from '../interfaces/i-cursos';
import { CursosService } from '../services/cursos.service';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './cursos.html',
  styleUrls: ['./cursos.css'],
  providers: [DatePipe]
})
export class CursosComponent implements OnInit {

  listaCursos: ICursos[] = [];
  cursoEditandoId: number | null = null;
  cursoEditando: ICursos | null = null;

  constructor(
    private cursosService: CursosService,
    private datePipe: DatePipe
  ) { }

  ngOnInit() {
    this.cargarCursos();
  }

  cargarCursos() {
    this.cursosService.getCursos().subscribe(cursos => {
      this.listaCursos = cursos;
    });
  }

  eliminarCurso(id: number) {
    Swal.fire({
      title: "Cursos",
      text: "¿Está seguro que desea eliminar este curso?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar"
    }).then(result => {
      if (result.isConfirmed) {
        this.cursosService.deleteCurso(id).subscribe(() => {
          this.cargarCursos();
          Swal.fire('Eliminado!', 'Curso eliminado correctamente ✅', 'success');
        });
      }
    });
  }

  activarEdicion(curso: ICursos) {
    this.cursoEditandoId = curso.id;
    this.cursoEditando = { ...curso };
  }

  guardarEdicion() {
    if (!this.cursoEditando) {
      Swal.fire('Error', 'No hay curso seleccionado para editar', 'error');
      return;
    }

    Swal.fire({
      title: 'Actualizar Curso',
      text: '¿Desea guardar los cambios?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, actualizar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed && this.cursoEditando) {
        const cursoAActualizar: ICursos = { ...this.cursoEditando };

        this.cursosService.putCurso(cursoAActualizar).subscribe({
          next: () => {
            const index = this.listaCursos.findIndex(c => c.id === cursoAActualizar.id);
            if (index !== -1) this.listaCursos[index] = { ...cursoAActualizar };

            Swal.fire('Actualizado!', 'El curso se actualizó correctamente ✅', 'success');
            this.cursoEditandoId = null;
            this.cursoEditando = null;
          },
          error: (err: Error) => Swal.fire('Error', err.message, 'error')
        });
      }
    });
  }

  formatearFecha(fecha: string): string {
    return this.datePipe.transform(fecha, 'yyyy-MM-dd') || '';
  }
}
