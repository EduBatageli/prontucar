using Microsoft.AspNetCore.Mvc;
using prontucar.api.autenticacao;

namespace prontucar.api.login;

[ApiController]
[Route("api/logout")]
public class LogoutDeUsuario : ControllerBase
{
    // A tela não consegue apagar um cookie HttpOnly, então quem apaga é a API
    [HttpPost]
    public IActionResult Sair()
    {
        CookieDoToken.Apagar(HttpContext);
        return NoContent();
    }
}
