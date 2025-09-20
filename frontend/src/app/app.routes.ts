import { Routes } from '@angular/router';
import { EstudiantesComponent } from './estudiantes/estudiantes';
import { NuevoEstudianteComponent } from './estudiantes/nuevo-estudiante/nuevo-estudiante';
import { CursosComponent } from './cursos/cursos';
import { NuevoCursoComponent } from './cursos/nuevo-curso/nuevo-curso';
import { HomeComponent } from './home/home.component';
import { InscripcionesComponent } from './inscripciones/inscripciones';
import { NuevoInscripcionComponent } from './inscripciones/nueva-inscripcion/nueva-inscripcion';


export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    pathMatch: "full"
  },
  {
    path: 'admin',
    children: [
      {
        path: 'estudiantes',
        component: EstudiantesComponent
      },
      {
        path: 'estudiantes/editar/:id',
        component: NuevoEstudianteComponent
      },
      {
        path: 'cursos',
        component: CursosComponent
      },
      {
        path: 'cursos/editar/:id',
        component: NuevoCursoComponent
      },
      {
        path: 'inscripciones',
        component: InscripcionesComponent
      }
    ]
  },
  {
    path: 'nuevo-estudiante',
    component: NuevoEstudianteComponent,
    pathMatch: "full"
  },
  {
    path: 'nuevo-curso',
    component: NuevoCursoComponent,
    pathMatch: "full"
  },

  {
    path: 'nueva-inscripcion',
    component: NuevoInscripcionComponent,
    pathMatch: "full"
  },
  {
    path: 'editar-inscripcion/:id',
    component: NuevoInscripcionComponent,
    pathMatch: "full"
  },
];
