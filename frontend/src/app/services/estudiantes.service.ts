import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iestudiante } from '../interfaces/iestudiante';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {

  private readonly apiUrl = 'https://localhost:7170/api/estudiantes';

  constructor(private http: HttpClient) { }

  // Obtener todos los estudiantes
  getEstudiantes(): Observable<Iestudiante[]> {
    return this.http.get<Iestudiante[]>(this.apiUrl)
      .pipe(catchError(this.manejoError));
  }

  // Obtener un estudiante por id
  getEstudiante(id: number): Observable<Iestudiante> {
    return this.http.get<Iestudiante>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }

  // Crear un nuevo estudiante
  postEstudiante(estudiante: Iestudiante): Observable<Iestudiante> {
    return this.http.post<Iestudiante>(this.apiUrl, estudiante)
      .pipe(catchError(this.manejoError));
  }

  // Actualizar un estudiante
putEstudiante(estudiante: Iestudiante): Observable<Iestudiante> {
  return this.http.put<Iestudiante>(
    `${this.apiUrl}/${estudiante.id}`,
    estudiante
  ).pipe(catchError(this.manejoError));
}


  // Eliminar un estudiante
  deleteEstudiante(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }

  // Manejo de errores
  private manejoError(error: HttpErrorResponse) {
    const msg = error.error?.message || error.statusText || "Error de red";
    return throwError(() => new Error(msg));
  }
}
