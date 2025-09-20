namespace GestionCursos.Models
{
    public class Estudiantes
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public string Email { get; set; }
        public DateOnly FechaNacimiento { get; set; }


    }
}
