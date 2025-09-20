using GestionCursos.Models;
using Microsoft.EntityFrameworkCore;

namespace GestionCursos.Data
{
    public class GestionDbContext : DbContext
    {
        public GestionDbContext(DbContextOptions db) : base(db) { }

        public DbSet<Cursos> Cursos { get; set; }
        public DbSet<Estudiantes> Estudiantes { get; set; }
        public DbSet<Inscripciones> Inscripciones { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Relaciones
            modelBuilder.Entity<Inscripciones>()
                .HasOne(i => i.Curso)
                .WithMany()
                .HasForeignKey(i => i.CursoId);

            modelBuilder.Entity<Inscripciones>()
                .HasOne(i => i.Estudiante)
                .WithMany()
                .HasForeignKey(i => i.EstudianteId);

            modelBuilder.Entity<Inscripciones>()
                .HasIndex(i => new { i.CursoId, i.EstudianteId })
                .IsUnique();
        }
    }
}
