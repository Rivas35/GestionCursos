export interface IInscripcion {
  id: number;
  cursoId: number;
  estudianteId: number;
  curso: ICurso;
  estudiante: IEstudiante;
}

export interface ICurso {
  id: number;
  nombres: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
}

export interface IEstudiante {
  id: number;
  nombre: string;
  apellidos: string;
  email: string;
  fechaNacimiento: string;
}

