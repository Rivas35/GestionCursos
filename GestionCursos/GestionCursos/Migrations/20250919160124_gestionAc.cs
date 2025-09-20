using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GestionCursos.Migrations
{
    /// <inheritdoc />
    public partial class gestionAc : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Inscripciones",
                table: "Inscripciones");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Inscripciones",
                table: "Inscripciones",
                column: "Id");

            migrationBuilder.CreateIndex(
                name: "IX_Inscripciones_CursoId_EstudianteId",
                table: "Inscripciones",
                columns: new[] { "CursoId", "EstudianteId" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Inscripciones",
                table: "Inscripciones");

            migrationBuilder.DropIndex(
                name: "IX_Inscripciones_CursoId_EstudianteId",
                table: "Inscripciones");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Inscripciones",
                table: "Inscripciones",
                columns: new[] { "CursoId", "EstudianteId" });
        }
    }
}
