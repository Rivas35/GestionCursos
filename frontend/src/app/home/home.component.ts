import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { CursosService } from '../services/cursos.service';
import { EstudiantesService } from '../services/estudiantes.service';
import { InscripcionesService } from '../services/inscripciones.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  cursos: any[] = [];
  estudiantes: any[] = [];
  inscripciones: any[] = [];

  constructor(
    private cursosService: CursosService,
    private estudiantesService: EstudiantesService,
    private inscripcionesService: InscripcionesService
  ) {}

  ngOnInit() {
    this.cargarCursos();
    this.cargarEstudiantes();
    this.cargarInscripciones();
  }

  cargarCursos() {
    this.cursosService.getCursos().subscribe(res => this.cursos = res);
  }

  cargarEstudiantes() {
    this.estudiantesService.getEstudiantes().subscribe(res => this.estudiantes = res);
  }

  cargarInscripciones() {
    this.inscripcionesService.getInscripciones().subscribe(res => this.inscripciones = res);
  }

}
