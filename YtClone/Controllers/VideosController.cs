using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;
using YtClone.Models;
using YtClone.DTOs;

namespace YtClone.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VideosController : ControllerBase
    {
        private readonly IAppDbContext _context;
        private readonly IWebHostEnvironment _env;
        public VideosController(IAppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }
        [HttpPost("test-upload")]
        [RequestSizeLimit(1_500_000_000)]
        public IActionResult TestUpload(IFormFile File) // Note que estamos recebendo APENAS o IFormFile
        {
            if (File != null && File.Length > 0)
            {
                return Ok(new 
                { 
                    message = "Endpoint de TESTE recebeu o arquivo com sucesso!", 
                    fileName = File.FileName, 
                    size = File.Length 
                });
            }

            // Se chegar aqui, o model binder não conseguiu associar o arquivo.
            return BadRequest("Endpoint de TESTE falhou em receber o arquivo.");
        }

        [HttpPost("upload")]
        [RequestSizeLimit(1_500_000_000)]
        public async Task<IActionResult> Upload([FromForm] UploadVideoDto dto)
        {
            // A validação do ModelState agora verifica os dois arquivos, graças aos atributos [Required] no DTO
            if (!ModelState.IsValid) return BadRequest(ModelState);

            // --- SETUP DOS DIRETÓRIOS ---
            var uploadsDir = Path.Combine(_env.ContentRootPath, "wwwroot", "uploads");
            var thumbsDir = Path.Combine(_env.ContentRootPath, "wwwroot", "thumbs");
            Directory.CreateDirectory(uploadsDir);
            Directory.CreateDirectory(thumbsDir);

            // --- PROCESSAMENTO DO VÍDEO ---
            var videoFile = dto.File;
            var videoExtension = Path.GetExtension(videoFile.FileName);
            // Usamos um Guid único para o vídeo e a thumbnail, para mantê-los associados
            var guid = Guid.NewGuid();
            var videoFileName = $"{guid}{videoExtension}";
            var videoLocalPath = Path.Combine(uploadsDir, videoFileName);

            await using (var stream = new FileStream(videoLocalPath, FileMode.Create))
            {
                await videoFile.CopyToAsync(stream);
            }
            var videoUrl = $"/uploads/{videoFileName}";

            // --- PROCESSAMENTO DA THUMBNAIL ---
            var thumbnailFile = dto.ThumbnailFile;
            var thumbExtension = Path.GetExtension(thumbnailFile.FileName);
            var thumbFileName = $"{guid}{thumbExtension}"; // Mesmo Guid, extensão da imagem
            var thumbLocalPath = Path.Combine(thumbsDir, thumbFileName);

            await using (var stream = new FileStream(thumbLocalPath, FileMode.Create))
            {
                await thumbnailFile.CopyToAsync(stream);
            }
            var thumbnailUrl = $"/thumbs/{thumbFileName}";

            // --- CRIAÇÃO DO REGISTRO NO BANCO DE DADOS ---
            var video = new Video
            {
                Titulo = dto.Titulo,
                Descricao = dto.Descricao,
                Url = videoUrl,
                ThumbnailUrl = thumbnailUrl, // Atribui a URL da thumbnail upada
                UsuarioId = dto.UsuarioId,
                Storage = VideoStorageProvider.Local,
                ObjectKey = $"uploads/{videoFileName}",
                LocalPath = videoLocalPath,
                ContentType = videoFile.ContentType,
                SizeBytes = videoFile.Length,
                Status = VideoStatus.Ready
            };

            _context.Videos.Add(video);
            await _context.SaveChangesAsync();

            return Ok(video);
        }

        // GET: api/Videos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Video>>> GetVideos()
        {
            return await _context.Videos
                .Include(v => v.Usuario)
                .OrderByDescending(v => v.PublicadoEm)
                .ToListAsync();
        }

        // GET: api/Videos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Video>> GetVideo(int id)
        {
            var video = await _context.Videos
                        .Include(v => v.Usuario) // Adicione esta linha para carregar o autor
                        .FirstOrDefaultAsync(v => v.Id == id);

            if (video == null)
            {
                return NotFound();
            }

            return video;
        }

        [HttpPost]
        public async Task<ActionResult<Video>> PostVideo([FromBody] CreateVideoDto videoDto)
        {
            var usuarioExistente = await _context.Usuarios.FindAsync(videoDto.UsuarioId);

            if (usuarioExistente == null)
            {
                return BadRequest("Usuário não encontrado.");
            }

            var video = new Video
            {
                Titulo = videoDto.Titulo,
                Descricao = videoDto.Descricao,
                Url = videoDto.Url,
                UsuarioId = videoDto.UsuarioId,
                Usuario = usuarioExistente
            };

            _context.Videos.Add(video);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetVideo", new { id = video.Id }, video);
        }

        // PUT: api/Videos/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutVideo(int id, Video video)
        {
            if (id != video.Id)
            {
                return BadRequest();
            }

            _context.UpdateVideo(video);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!VideoExists(id))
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

        // DELETE: api/Videos/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteVideo(int id)
        {
            var video = await _context.Videos.FindAsync(id);
            if (video == null)
            {
                return NotFound();
            }

            _context.Videos.Remove(video);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("{videoId}/Curtidas")]
        public async Task<ActionResult<object>> GetCurtidasPorVideo(int videoId)
        {
            var videoExiste = await _context.Videos.AnyAsync(u => u.Id == videoId);
            if (!videoExiste)
            {
                return NotFound($"Video com ID {videoId} não encontrado.");
            }
            
            // Contagem de curtidas
            var numeroDeGostei = await _context.Curtidas
                .CountAsync(c => c.VideoId == videoId && c.Interacao == TipoDeInteracao.Gostei);

            // Contagem de descurtidas
            var numeroDeNaoGostei = await _context.Curtidas
                .CountAsync(c => c.VideoId == videoId && c.Interacao == TipoDeInteracao.NaoGostei);

            // Retorna um objeto anônimo com as duas contagens
            return Ok(new { gostei = numeroDeGostei, naoGostei = numeroDeNaoGostei });
        }
        [HttpGet("{videoId}/Comentarios")]
        public async Task<ActionResult<IEnumerable<object>>> GetComentariosPorVideo(int videoId)
        {
            var videoExiste = await _context.Videos.AnyAsync(u => u.Id == videoId);
            if (!videoExiste)
            {
                return NotFound($"Video com ID {videoId} não encontrado.");
            }

            var comentarios = await _context.Comentarios
                .Where(c => c.VideoId == videoId)
                .Include(c => c.Usuario) // Incluímos o objeto do usuário
                .Select(c => new 
                {
                    // Selecionamos apenas os campos que o frontend precisa
                    id = c.Id,
                    texto = c.Texto,
                    usuarioId = c.UsuarioId,
                    usuarioNome = c.Usuario.Nome // Acessamos o nome pelo objeto Usuario
                })
                .ToListAsync();
                
            return Ok(comentarios);
        }
        private bool VideoExists(int id)
        {
            return _context.Videos.Any(e => e.Id == id);
        }
    }
}