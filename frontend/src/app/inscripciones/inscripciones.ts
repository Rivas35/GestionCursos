import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { IInscripcion } from '../interfaces/i-inscripcion';
import { InscripcionesService } from '../services/inscripciones.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-inscripciones',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './inscripciones.html',
  styleUrls: ['./inscripciones.css']
})
export class InscripcionesComponent {
  listaInscripciones!: IInscripcion[];

  cursos: any[] = [];       // 🔹 Lista de cursos
  estudiantes: any[] = [];  // 🔹 Lista de estudiantes

  constructor(
    private inscripcionesService: InscripcionesService,
    private router: Router
  ) { }

  ngOnInit() {
    this.cargarInscripciones();
    this.cargarCursos();
    this.cargarEstudiantes();
  }

  cargarInscripciones() {
    this.inscripcionesService.getInscripciones().subscribe((inscripciones) => {
      this.listaInscripciones = inscripciones;
    });
  }

  cargarCursos() {
    this.inscripcionesService.getCursos().subscribe(c => this.cursos = c);
  }

  cargarEstudiantes() {
    this.inscripcionesService.getEstudiantes().subscribe(e => this.estudiantes = e);
  }

  eliminarInscripcion(id: number) {
    Swal.fire({
      title: "Inscripciones",
      text: "¿Está seguro que desea eliminar este registro?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar"
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.inscripcionesService.eliminarInscripcion(id).subscribe(() => {
          this.cargarInscripciones();
          Swal.fire(
            'Registro Eliminado!',
            'La inscripción fue eliminada exitosamente.',
            'success'
          );
        });
      }
    });
  }

 guardarEdicion(inscripcion: IInscripcion) {
  this.inscripcionesService.putInscripcion(inscripcion).subscribe({
    next: (res) => {

      const index = this.listaInscripciones.findIndex(i => i.id === inscripcion.id);

      if (index !== -1) this.listaInscripciones[index] = { ...res };

      Swal.fire('Actualizado!', 'La inscripción se actualizó correctamente ✅', 'success');
    },
    error: (err: Error) => Swal.fire('Error', err.message, 'error')
  });
}

}

