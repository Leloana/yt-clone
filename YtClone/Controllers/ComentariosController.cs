using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.Models;
using YtClone.DTOs; // Adicione o DTO
namespace YtClone.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ComentariosController : ControllerBase
    {
        private readonly IAppDbContext _context;
        public ComentariosController(IAppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Comentario>>> GetComentario()
        {
            return await _context.Comentarios.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Comentario>> GetComentario(int id)
        {
            var comentario = await _context.Comentarios.FindAsync(id);
            if (comentario == null)
            {
                return NotFound();
            }
            return comentario;
        }

        [HttpPost]
        public async Task<ActionResult<Comentario>> PostComentario(CreateComentarioDto comentarioDto)
        {
            var videoExistente = await _context.Videos.FindAsync(comentarioDto.VideoId);
            var usuarioExistente = await _context.Usuarios.FindAsync(comentarioDto.UsuarioId);

            if (videoExistente == null || usuarioExistente == null)
            {
                return BadRequest("Vídeo ou usuário não encontrado.");
            }
            
            var novoComentario = new Comentario
            {
                VideoId = comentarioDto.VideoId,
                UsuarioId = comentarioDto.UsuarioId,
                Texto = comentarioDto.Texto,
                Video = videoExistente,
                Usuario = usuarioExistente
            };

            _context.Comentarios.Add(novoComentario);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetComentario", new { id = novoComentario.Id }, novoComentario);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> PutComentario(int id, Comentario comentario)
        {
            if (id != comentario.Id)
            {
                return BadRequest("");
            }
            _context.UpdateComentario(comentario);
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ComentarioExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteComentario(int id)
        {
            var comentario = await _context.Comentarios.FindAsync(id);
            if (comentario == null)
            {
                return NotFound();
            }

            _context.Comentarios.Remove(comentario);
            await _context.SaveChangesAsync();

            return NoContent();
        }
        private bool ComentarioExists(int id)
        {
            return _context.Comentarios.Any(e => e.Id == id);
        }
    }
}