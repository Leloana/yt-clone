using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.DTOs;
using YtClone.Models;
using System.Threading.Tasks;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IAppDbContext _context;

    public AuthController(IAppDbContext context)
    {
        _context = context;
    }

    [HttpPost("login")]
    public async Task<ActionResult<Usuario>> Login([FromBody] LoginDto loginDto)
    {
        var usuario = await _context.Usuarios
            .FirstOrDefaultAsync(u => u.Nome == loginDto.Nome);

        if (usuario == null)
        {
            return Unauthorized("Nome de usuário incorreto.");
        }

        // Em um cenário real, a senha seria verificada aqui.
        // Como estamos usando SenhaHash para teste, a comparação é direta.
        if (usuario.SenhaHash != loginDto.SenhaHash)
        {
            return Unauthorized("Senha incorreta.");
        }

        // Retorna o objeto completo do usuário para o frontend
        return Ok(usuario);
    }
    [HttpPost("register")]
    public async Task<ActionResult<Usuario>> Register([FromBody] Usuario usuario)
    {
        // Verifica se o nome de usuário já existe
        var userExists = await _context.Usuarios.AnyAsync(u => u.Nome == usuario.Nome);
        if (userExists)
        {
            return Conflict("Nome de usuário já existe.");
        }
        
        _context.Usuarios.Add(usuario);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(Login), new { nome = usuario.Nome }, usuario);
    }
}