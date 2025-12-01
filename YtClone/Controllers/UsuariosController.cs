using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.Models;

namespace YtClone.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly IAppDbContext _context;
        public UsuariosController(IAppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Usuario>>> GetUsuarios()
        {
            return await _context.Usuarios.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Usuario>> GetUsuario(int id)
        {
            var User = await _context.Usuarios.FindAsync(id);
            if (User == null)
            {
                return NotFound();
            }
            return User;
        }

        [HttpPost]
        public async Task<ActionResult<Usuario>> PostUsuario(Usuario User)
        {
            _context.Usuarios.Add(User);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetUsuario", new { id = User.Id }, User);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> PutUsuario(int id, Usuario User)
        {
            if (id != User.Id)
            {
                return BadRequest("");
            }
            _context.UpdateUsuario(User);
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!UsuarioExists(id))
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
        public async Task<IActionResult> DeleteUsuario(int id)
        {
            // Verificação de segurança: um admin ou o próprio usuário pode se deletar?
            // Implemente sua lógica de permissão aqui.

            var usuarioParaDeletar = await _context.Usuarios.FindAsync(id);

            if (usuarioParaDeletar == null)
            {
                return NotFound();
            }

            // --- ETAPA MANUAL ANTES DA EXCLUSÃO ---
            // 1. Encontre todos os registros na tabela 'Segue' onde este usuário está envolvido,
            //    seja como seguidor ou como seguido.
            var relacoesSegue = await _context.Segues
                .Where(s => s.UsuarioSegueId == id || s.UsuarioSeguidoId == id)
                .ToListAsync();

            // 2. Se houver alguma relação, remova-a.
            if (relacoesSegue.Any())
            {
                _context.Segues.RemoveRange(relacoesSegue);
            }
            // --- FIM DA ETAPA MANUAL ---

            // 3. Agora, remova o usuário.
            // O EF Core e o banco de dados cuidarão de deletar em cascata os Vídeos,
            // Comentários e Curtidas, graças à configuração que fizemos na Parte 1.
            _context.Usuarios.Remove(usuarioParaDeletar);

            // 4. Salve todas as mudanças (exclusão dos segues e do usuário) de uma vez.
            await _context.SaveChangesAsync();

            return NoContent(); // Sucesso
        }
        
        [HttpGet("{usuarioId}/Videos")]
        public async Task<ActionResult<IEnumerable<Video>>> GetVideosPorUsuario(int usuarioId)
        {
            // Verifica se o usuário existe
            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == usuarioId);
            if (!usuarioExiste)
            {
                return NotFound($"Usuário com ID {usuarioId} não encontrado.");
            }

            // Busca os vídeos com base no UsuarioId
            var videos = await _context.Videos
                .Where(v => v.UsuarioId == usuarioId)
                .Include(v => v.Usuario) // Adicione esta linha
                .OrderByDescending(v => v.PublicadoEm)
                .ToListAsync();

            return Ok(videos);
        }

        [HttpGet("{usuarioId}/Seguidores")]
        public async Task<ActionResult<IEnumerable<Usuario>>> GetSeguidoresPorUsuario(int usuarioId)
        {
            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == usuarioId);
            if (!usuarioExiste)
            {
                return NotFound($"Usuário com ID {usuarioId} não encontrado.");
            }
            var seguidores = await _context.Segues
                .Where(s => s.UsuarioSeguidoId == usuarioId)
                .Include(s => s.UsuarioSegue) 
                .Select(s => s.UsuarioSegue)                
                .ToListAsync();

            return Ok(seguidores);
        }

        [HttpGet("{usuarioId}/Seguindo")]
        public async Task<ActionResult<IEnumerable<Usuario>>> GetSeguindoPorUsuario(int usuarioId)
        {
            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == usuarioId);
            if (!usuarioExiste)
            {
                return NotFound($"Usuário com ID {usuarioId} não encontrado.");
            }
            var seguindo = await _context.Segues
                .Where(s => s.UsuarioSegueId == usuarioId)
                .Include(s => s.UsuarioSeguido) 
                .Select(s => s.UsuarioSeguido)
                .ToListAsync();

            return Ok(seguindo);
        }

        [HttpGet("{usuarioId}/Curtidas")]
        public async Task<ActionResult<IEnumerable<Usuario>>> GetCurtidasPorUsuario(int usuarioId)
        {
            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == usuarioId);
            if (!usuarioExiste)
            {
                return NotFound($"Usuário com ID {usuarioId} não encontrado.");
            }
            var curtidas = await _context.Curtidas
                .Where(c => c.UsuarioId == usuarioId)
                .Include(c => c.Video)
                .Select(c => c.Video)
                .ToListAsync();

            return Ok(curtidas);
        }
        private bool UsuarioExists(int id)
        {
            return _context.Usuarios.Any(e => e.Id == id);
        }
    }
}