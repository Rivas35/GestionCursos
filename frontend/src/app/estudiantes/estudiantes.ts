import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // <-- necesario para routerLink
import Swal from 'sweetalert2';
import { Iestudiante } from '../interfaces/iestudiante';
import { EstudiantesService } from '../services/estudiantes.service';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule], // <-- agregado RouterModule
  templateUrl: './estudiantes.html',
  styleUrls: ['./estudiantes.css'],
  providers: [DatePipe] // <-- DatePipe debe ir en providers
})
export class EstudiantesComponent implements OnInit {

  listaEstudiantes: Iestudiante[] = [];
  estudianteEditandoId: number | null = null;
  estudianteEditando: Iestudiante | null = null;

  constructor(
    private estudiantesService: EstudiantesService,
    private datePipe: DatePipe
  ) { }

  ngOnInit() {
    this.cargarEstudiantes();
  }

  cargarEstudiantes() {
    this.estudiantesService.getEstudiantes().subscribe(estudiantes => {
      this.listaEstudiantes = estudiantes;
    });
  }

  eliminarEstudiante(id: number) {
    Swal.fire({
      title: "Estudiantes",
      text: "¿Está seguro que desea eliminar este estudiante?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar"
    }).then(result => {
      if (result.isConfirmed) {
        this.estudiantesService.deleteEstudiante(id).subscribe(() => {
          this.cargarEstudiantes();
          Swal.fire('Eliminado!', 'Estudiante eliminado correctamente ✅', 'success');
        });
      }
    });
  }

  activarEdicion(estudiante: Iestudiante) {
    this.estudianteEditandoId = estudiante.id;
    this.estudianteEditando = { ...estudiante };
  }

  guardarEdicion() {
    if (!this.estudianteEditando) {
      Swal.fire('Error', 'No hay estudiante seleccionado para editar', 'error');
      return;
    }

    Swal.fire({
      title: 'Actualizar Estudiante',
      text: '¿Desea guardar los cambios?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, actualizar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed && this.estudianteEditando) {
        const estudianteAActualizar: Iestudiante = { ...this.estudianteEditando };

        this.estudiantesService.putEstudiante(estudianteAActualizar).subscribe({
          next: (res) => {
            const index = this.listaEstudiantes.findIndex(e => e.id === res.id);
            if (index !== -1) this.listaEstudiantes[index] = res;

            this.estudianteEditandoId = null;
            this.estudianteEditando = null;
            Swal.fire('Actualizado!', 'El estudiante se actualizó correctamente ✅', 'success');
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
