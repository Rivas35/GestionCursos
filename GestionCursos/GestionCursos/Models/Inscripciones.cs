using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GestionCursos.Models
{
    public class Inscripciones
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }
        public int CursoId { get; set; }
        public int EstudianteId { get; set; }

        // Relaciones
        public Cursos Curso { get; set; }
        public Estudiantes Estudiante { get; set; }

    }
}
