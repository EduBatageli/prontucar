using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using prontucar.api.autenticacao;
using prontucar.service.usuario;

namespace prontucar.api.login;

[ApiController]
[Route("api/login")]
public class LoginDeUsuario(UsuarioService usuarioService, TokenService tokenService) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting("login")]
    public async Task<IActionResult> Logar(LoginDeUsuariosRequest request)
    {
        try
        {
            
            var login = await usuarioService.LoginAsync(request.email, request.senha);

            if (login == null)
            {
                return Unauthorized(new { erro = "Email ou senha inválidos" });
            }

            // O token vai só no cookie, nunca no corpo da resposta
            CookieDoToken.Gravar(HttpContext, tokenService.Gerar(login.Value));
            return NoContent();
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }
}
