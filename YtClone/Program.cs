using Microsoft.AspNetCore.Http.Features;
using Microsoft.Extensions.FileProviders;
using Microsoft.EntityFrameworkCore;
using YtClone.Data;

var builder = WebApplication.CreateBuilder(args);

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// DB
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IAppDbContext, AppDbContext>();

// CORS (registre a policy)
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials() // se for usar cookies/aut
    );
});

// Defina um limite de tamanho generoso para o corpo do formulário (multipart)
builder.Services.Configure<FormOptions>(options =>
{
    // O valor deve ser pelo menos o tamanho do maior upload que você espera
    options.MultipartBodyLengthLimit = 1_500_000_000; // 1.5 GB
});

// Configure o limite de tamanho máximo do corpo da requisição para o Kestrel
builder.WebHost.ConfigureKestrel(serverOptions =>
{
    serverOptions.Limits.MaxRequestBodySize = 1_500_000_000; // 1.5 GB
});


var uploadsPath = Path.Combine(builder.Environment.ContentRootPath, "wwwroot", "uploads");
Directory.CreateDirectory(uploadsPath);

var app = builder.Build();

// Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// HTTPS redirection (ok manter; se atrapalhar no dev, pode comentar)
app.UseHttpsRedirection();

// Static files (wwwroot inteiro já cobre /uploads)
app.UseStaticFiles();

// Roteamento → CORS → Auth → Endpoints
app.UseRouting();

app.UseCors(); // usa a default policy registrada acima

// app.UseAuthentication(); // se estiver usando [Authorize]
app.UseAuthorization();

app.MapControllers();

app.Run();
