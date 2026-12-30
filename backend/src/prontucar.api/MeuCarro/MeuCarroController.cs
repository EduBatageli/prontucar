using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using prontucar.api.autenticacao;
using prontucar.service.carro;

namespace prontucar.api.meucarro;

[ApiController]
[Route("api/meu-carro")]
[Authorize]
public class MeuCarroController(CarroService carroService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Buscar()
    {
        var carros = await carroService.ListarAsync(User.PegarId());

        var resposta = new MeuCarroResponse
        {
            Carros = carros.Select(carro => new CarroResponse
            {
                Id = carro.Id,
                Nome = $"{carro.Marca} {carro.Modelo} {carro.Ano}",
                KmAtual = carro.KmAtual,
                ProximosCuidados = [] // ainda não há cuidados no banco
            }).ToList()
        };

        return Ok(resposta);
    }
}
