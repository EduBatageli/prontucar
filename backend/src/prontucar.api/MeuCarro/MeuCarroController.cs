using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using prontucar.api.autenticacao;

namespace prontucar.api.meucarro;

[ApiController]
[Route("api/meu-carro")]
[Authorize]
public class MeuCarroController : ControllerBase
{
    [HttpGet]
    public IActionResult Buscar()
    {
        var usuarioId = User.PegarId();
        return Ok(new MeuCarroResponse { Carros = CarrosDeExemplo.Lista });
    }
}
