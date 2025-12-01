using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.DTOs;
using YtClone.Models;

namespace YtClone.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SeguesController : ControllerBase
    {
        private readonly IAppDbContext _context;

        public SeguesController(IAppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Seguir([FromBody] CreateSegueDto segueDto)
        {
            // 1. Busque os usuários no banco de dados usando os IDs do DTO
            var usuarioSegue = await _context.Usuarios.FindAsync(segueDto.UsuarioSegueId);
            var usuarioSeguido = await _context.Usuarios.FindAsync(segueDto.UsuarioSeguidoId);

            // 2. Valide se os usuários existem e se não estão tentando seguir a si mesmos
            if (usuarioSegue == null || usuarioSeguido == null)
            {
                return BadRequest("Usuário que segue ou usuário seguido não encontrado.");
            }

            if (segueDto.UsuarioSegueId == segueDto.UsuarioSeguidoId)
            {
                return BadRequest("Um usuário não pode seguir a si mesmo.");
            }

            // 3. Verifique se a relação já existe
            var relacaoExistente = await _context.Segues
                .FirstOrDefaultAsync(s => s.UsuarioSegueId == segueDto.UsuarioSegueId && s.UsuarioSeguidoId == segueDto.UsuarioSeguidoId);

            if (relacaoExistente != null)
            {
                return Conflict("Este usuário já está seguindo o outro.");
            }

            // 4. Crie o objeto Segue e associe os usuários existentes
            var novaRelacao = new Segue
            {
                UsuarioSegueId = segueDto.UsuarioSegueId,
                UsuarioSeguidoId = segueDto.UsuarioSeguidoId,
                UsuarioSegue = usuarioSegue,
                UsuarioSeguido = usuarioSeguido
            };

            // 5. Adicione a nova relação ao contexto
            _context.Segues.Add(novaRelacao);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(Seguir), new { id = novaRelacao.Id }, novaRelacao);
        }

        [HttpDelete("{usuarioSegueId}/{usuarioSeguidoId}")]
        public async Task<IActionResult> DeixarDeSeguir(int usuarioSegueId, int usuarioSeguidoId)
        {
            var relacao = await _context.Segues
                .FirstOrDefaultAsync(s => s.UsuarioSegueId == usuarioSegueId && s.UsuarioSeguidoId == usuarioSeguidoId);

            if (relacao == null)
            {
                return NotFound("Relação de seguir não encontrada.");
            }

            _context.Segues.Remove(relacao);
            await _context.SaveChangesAsync();

            return NoContent();
        }
        
            // NOVO ENDPOINT PARA VERIFICAR SE SEGUE
        [HttpGet("check")]
        public async Task<IActionResult> CheckSegue([FromQuery] int seguidorId, [FromQuery] int seguidoId)
        {
            var segue = await _context.Segues
                .FirstOrDefaultAsync(s => s.UsuarioSegueId == seguidorId && s.UsuarioSeguidoId == seguidoId);

            // Retorna um JSON simples com a propriedade 'isFollowing'
            return Ok(new { isFollowing = segue != null });
        }


    }
}