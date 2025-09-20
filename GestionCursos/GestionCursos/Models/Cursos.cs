namespace GestionCursos.Models
{
    public class Cursos
    {

        public int Id { get; set; }
        public string Nombres { get; set; }
        public string Descripcion { get; set; }

        public DateOnly FechaInicio { get; set; }
        public DateOnly FechaFin { get; set; }

    }
}
