using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using prontucar.service.usuario;

namespace prontucar.api.login;

[ApiController]
[Route("api/login")]
public class LoginDeUsuario(UsuarioService usuarioService) : ControllerBase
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

            return Ok(new { id = login });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }
}
