using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.Models;

namespace YtClone.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CurtidasController : ControllerBase
    {
        private readonly IAppDbContext _context;
        public CurtidasController(IAppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Curtida>>> GetCurtidas()
        {
            return await _context.Curtidas.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Curtida>> GetCurtida(int id)
        {
            var curtida = await _context.Curtidas.FindAsync(id);
            if (curtida == null)
            {
                return NotFound();
            }
            return curtida;
        }

        [HttpPost("Gostei/{videoId}/{usuarioId}")]
        public async Task<IActionResult> PostGosteiDoVideo(int videoId, int usuarioId)
        {
            return await HandleCurtida(videoId, usuarioId, TipoDeInteracao.Gostei);
        }

        [HttpPost("NaoGostei/{videoId}/{usuarioId}")]
        public async Task<IActionResult> PostNaoGosteiDoVideo(int videoId, int usuarioId)
        {
            return await HandleCurtida(videoId, usuarioId, TipoDeInteracao.NaoGostei);
        }

        [HttpDelete("{videoId}/{usuarioId}")]
        public async Task<IActionResult> RemoveCurtida(int videoId, int usuarioId)
        {
            var curtidaExistente = await _context.Curtidas
                .FirstOrDefaultAsync(c => c.UsuarioId == usuarioId && c.VideoId == videoId);

            if (curtidaExistente == null)
            {
                return NotFound("Curtida não encontrada.");
            }

            _context.Curtidas.Remove(curtidaExistente);
            await _context.SaveChangesAsync();

            return NoContent(); // Retorna 204 No Content para uma exclusão bem-sucedida
        }

        [HttpGet("video/{videoId}/usuario/{usuarioId}")]
        public async Task<ActionResult<string>> GetInteracaoPorUsuario(int videoId, int usuarioId)
        {
            var curtida = await _context.Curtidas
                .FirstOrDefaultAsync(c => c.VideoId == videoId && c.UsuarioId == usuarioId);

            if (curtida == null)
            {
                // Se não houver curtida, retorna "Nenhum"
                return Ok(TipoDeInteracao.Nenhum.ToString());
            }

            // Retorna o tipo de interação como string
            return Ok(curtida.Interacao.ToString());
        }

        private async Task<IActionResult> HandleCurtida(int videoId, int usuarioId, TipoDeInteracao interacao)
        {
            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == usuarioId);
            var videoExiste = await _context.Videos.AnyAsync(v => v.Id == videoId);

            if (!usuarioExiste || !videoExiste)
            {
                return BadRequest("Usuário ou vídeo não encontrado.");
            }

            var curtidaExistente = await _context.Curtidas
                .FirstOrDefaultAsync(c => c.UsuarioId == usuarioId && c.VideoId == videoId);

            if (curtidaExistente == null)
            {
                var novaCurtida = new Curtida
                {
                    UsuarioId = usuarioId,
                    VideoId = videoId,
                    Interacao = interacao
                };
                _context.Curtidas.Add(novaCurtida);
            }
            else
            {
                // Se a interação for a mesma, remove a curtida
                if (curtidaExistente.Interacao == interacao)
                {
                    _context.Curtidas.Remove(curtidaExistente);
                }
                // Se for diferente, atualiza a curtida
                else
                {
                    curtidaExistente.Interacao = interacao;
                    _context.Curtidas.Update(curtidaExistente);
                }
            }
            await _context.SaveChangesAsync();
            return Ok(); // Retorna um 200 OK para sucesso
        }

    }
}