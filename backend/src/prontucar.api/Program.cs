using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using prontucar.api.autenticacao;
using prontucar.infrastructure.Database;
using prontucar.infrastructure.Security;
using prontucar.service.carro;
using prontucar.service.usuario;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<ProntuCarDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddScoped<PasswordHasher>();
builder.Services.AddScoped<UsuarioService>();
builder.Services.AddScoped<CarroService>();

// A mesma chave assina o token no login e confere a assinatura nas outras rotas
var chaveEmTexto = builder.Configuration["Jwt:Chave"];
if (string.IsNullOrEmpty(chaveEmTexto))
{
    throw new InvalidOperationException("Falta configurar a Jwt:Chave. Veja o passo 4 do readme.md");
}
var chaveDoToken = new SymmetricSecurityKey(Convert.FromBase64String(chaveEmTexto));

builder.Services.AddSingleton(chaveDoToken);
builder.Services.AddScoped<TokenService>();

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        // Por padrão, o token é lido do cabeçalho Authorization. Aqui ele vem do cookie.
        options.Events = new JwtBearerEvents
        {
            OnMessageReceived = contexto =>
            {
                contexto.Token = contexto.Request.Cookies[CookieDoToken.Nome];
                return Task.CompletedTask;
            }
        };
        options.MapInboundClaims = false; // mantém o nome "sub", em vez de trocar por um nome longo do .NET
        options.TokenValidationParameters = new TokenValidationParameters
        {
            IssuerSigningKey = chaveDoToken,
            ValidateIssuer = false,   // só esta API cria e
            ValidateAudience = false, // usa os tokens
            ClockSkew = TimeSpan.Zero // sem isso, o token valeria 5 minutos a mais
        };
    });

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy => policy
        .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials())); // deixa a tela enviar e receber o cookie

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
app.UseAuthentication(); // quem é você? (lê o token)
app.UseAuthorization();  // você pode entrar? (confere o [Authorize])
app.MapControllers();

app.Run();
