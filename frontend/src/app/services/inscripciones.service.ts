import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IInscripcion } from '../interfaces/i-inscripcion';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';


export interface IEstudiante {
  id: number;
  nombre: string;
  apellido: string;
}

export interface ICurso {
  id: number;
  nombre: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class InscripcionesService {
  private readonly apiUrl = 'https://localhost:7170/api/inscripciones';
  private readonly apiEstudiantes = 'https://localhost:7170/api/estudiantes';
  private readonly apiCursos = 'https://localhost:7170/api/cursos';

  constructor(private http: HttpClient) { }


  getInscripciones(): Observable<IInscripcion[]> {
    return this.http.get<IInscripcion[]>(this.apiUrl)
      .pipe(catchError(this.manejoError));
  }

  unInscripcion(id: number): Observable<IInscripcion> {
    return this.http.get<IInscripcion>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }

  postInscripcion(inscripcion: IInscripcion): Observable<IInscripcion> {
    return this.http.post<IInscripcion>(this.apiUrl, inscripcion)
      .pipe(catchError(this.manejoError));
  }

  putInscripcion(inscripcion: IInscripcion): Observable<IInscripcion> {
    return this.http.put<IInscripcion>(`${this.apiUrl}/${inscripcion.id}`, inscripcion)
      .pipe(catchError(this.manejoError));
  }

  eliminarInscripcion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }


  getEstudiantes(): Observable<IEstudiante[]> {
    return this.http.get<IEstudiante[]>(this.apiEstudiantes)
      .pipe(catchError(this.manejoError));
  }

  getCursos(): Observable<ICurso[]> {
    return this.http.get<ICurso[]>(this.apiCursos)
      .pipe(catchError(this.manejoError));
  }


  private manejoError(error: HttpErrorResponse) {
    let msg = "Error de red";

    if (typeof error.error === 'string') {
      msg = error.error;
    } else if (error.error?.message) {
      msg = error.error.message;
    } else if (error.statusText) {
      msg = error.statusText;
    }

    return throwError(() => new Error(`Error ${error.status}: ${msg}`));
  }
}
