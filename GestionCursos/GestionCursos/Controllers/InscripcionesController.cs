using GestionCursos.Data;
using GestionCursos.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GestionCursos.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InscripcionesController : ControllerBase
    {
        private readonly GestionDbContext _context;

        public InscripcionesController(GestionDbContext context)
        {
            _context = context;
        }

        // GET: api/Inscripciones
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Inscripciones>>> GetInscripciones()
        {
            return await _context.Inscripciones
                .Include(i => i.Curso)
                .Include(i => i.Estudiante)
                .ToListAsync();
        }

        // GET: api/Inscripciones/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Inscripciones>> GetInscripciones(int id)
        {
            var inscripcion = await _context.Inscripciones
                .Include(i => i.Curso)
                .Include(i => i.Estudiante)
                .FirstOrDefaultAsync(i => i.Id == id);

            if (inscripcion == null)
                return NotFound();

            return inscripcion;
        }

        // POST: api/Inscripciones
        [HttpPost]
        public async Task<ActionResult<Inscripciones>> PostInscripciones(Inscripciones inscripcion)
        {
            _context.Inscripciones.Add(inscripcion);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                if (_context.Inscripciones.Any(i => i.CursoId == inscripcion.CursoId && i.EstudianteId == inscripcion.EstudianteId))
                    return Conflict("El estudiante ya está inscrito en este curso.");
                else
                    throw;
            }

            return CreatedAtAction(nameof(GetInscripciones), new { id = inscripcion.Id }, inscripcion);
        }

        // PUT: api/Inscripciones/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutInscripciones(int id, Inscripciones inscripcion)
        {
            if (id != inscripcion.Id)
                return BadRequest();

            _context.Entry(inscripcion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!InscripcionesExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // DELETE: api/Inscripciones/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInscripciones(int id)
        {
            var inscripcion = await _context.Inscripciones.FindAsync(id);
            if (inscripcion == null)
                return NotFound();

            _context.Inscripciones.Remove(inscripcion);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool InscripcionesExists(int id)
        {
            return _context.Inscripciones.Any(e => e.Id == id);
        }
    }
}
