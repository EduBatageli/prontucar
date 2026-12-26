using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.JsonWebTokens;

namespace prontucar.api.meucarro;

[ApiController]
[Route("api/meu-carro")]
[Authorize]
public class MeuCarroController : ControllerBase
{
    [HttpGet]
    public IActionResult Buscar()
    {
        // O id vem do token, então não aparece no endereço e ninguém consegue trocá-lo
        var usuarioId = Guid.Parse(User.FindFirst(JwtRegisteredClaimNames.Sub)!.Value);

        // TODO: quando houver carros no banco, buscar só os que pertencem ao usuarioId.
        // Por enquanto, todos recebem os mesmos carros de exemplo.
        return Ok(new MeuCarroResponse { Carros = CarrosDeExemplo.Lista });
    }
}
