import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICursos } from '../interfaces/i-cursos';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  private readonly apiUrl = 'https://localhost:7170/api/cursos';

  constructor(private http: HttpClient) { }

  // Obtener todos los cursos
  getCursos(): Observable<ICursos[]> {
    return this.http.get<ICursos[]>(this.apiUrl)
      .pipe(catchError(this.manejoError));
  }

  // Obtener un curso por id
  getCurso(id: number): Observable<ICursos> {
    return this.http.get<ICursos>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }

  // Crear un nuevo curso
  postCurso(curso: ICursos): Observable<ICursos> {
    return this.http.post<ICursos>(this.apiUrl, curso)
      .pipe(catchError(this.manejoError));
  }

 // Actualizar un curso
putCurso(curso: ICursos): Observable<ICursos> {
  return this.http.put<ICursos>(
    `${this.apiUrl}/${curso.id}`,
    curso
  ).pipe(catchError(this.manejoError));
}



  // Eliminar un curso
  deleteCurso(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.manejoError));
  }

  // Manejo de errores
  private manejoError(error: HttpErrorResponse) {
    const msg = error.error?.message || error.statusText || "Error de red";
    return throwError(() => new Error(msg));
  }


}

