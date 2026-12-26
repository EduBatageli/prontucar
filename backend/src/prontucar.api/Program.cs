using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using prontucar.infrastructure.Database;
using prontucar.infrastructure.Security;
using prontucar.service.usuario;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<ProntuCarDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddScoped<PasswordHasher>();
builder.Services.AddScoped<UsuarioService>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy => policy
        .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
        .AllowAnyHeader()
        .AllowAnyMethod()));

// Contra força bruta: cada IP pode tentar o login 5 vezes a cada 10 minutos.
// Atrás de um proxy (nginx), veja docs/debitos-tecnicos/ip-atras-do-nginx.md
builder.Services.AddRateLimiter(options =>
{
    options.AddPolicy("login", contexto => RateLimitPartition.GetFixedWindowLimiter(
        partitionKey: contexto.Connection.RemoteIpAddress?.ToString() ?? "desconhecido",
        factory: _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 5,
            Window = TimeSpan.FromMinutes(10)
        }));

    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = async (contexto, cancelamento) =>
        await contexto.HttpContext.Response.WriteAsJsonAsync(
            new { erro = "Muitas tentativas de login. Aguarde 10 minutos e tente de novo." },
            cancelamento);
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors();
app.UseRateLimiter(); // depois do CORS, senão a tela não consegue ler o erro 429
app.UseAuthorization();
app.MapControllers();

app.Run();
