using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using prontucar.api.autenticacao;
using prontucar.service.carro;

namespace prontucar.api.carros;

[ApiController]
[Route("api/carros")]
[Authorize]
public class CarrosController(CarroService carroService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Cadastrar(CarroRequest request)
    {
        try
        {
            var carro = await carroService.CadastrarAsync(
                User.PegarId(),
                request.marca,
                request.modelo,
                request.finalPlaca,
                request.ano,
                request.kmAtual);

            return StatusCode(StatusCodes.Status201Created, new { id = carro.Id });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }
}
