using prontucar.domain.Usuario;
using Microsoft.AspNetCore.Mvc;
using prontucar.service.UsuarioService;

namespace prontucar.api.controller.CadastroDeUsuario;

[ApiController]
[Route("api/cadastro")]
public class CadastroDeUsuario(UsuarioService usuarioService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Registrar(CadastroDeUsuariosRequest request)
    {
        try
        {
            var nomeValidado = usuarioService.ValidarNome(request.nome);
            var emailValidado = usuarioService.ValidarEmail(request.email);
            var senhaCriptografada = usuarioService.ValidarSenha(request.senha);

            if (await usuarioService.EmailJaCadastradoAsync(emailValidado))
            {
                return Conflict(new { erro = "Este email já está cadastrado" });
            }

            var registro = new Usuario(nomeValidado, emailValidado, senhaCriptografada);

            if (!await usuarioService.SalvarAsync(registro))
            {
                return Conflict(new { erro = "Este email já está cadastrado" });
            }

            var resposta = new CadastroResponse
            {
                Id = registro.Id,
                Nome = registro.Nome,
                Email = registro.Email,
                DataDeCadastro = registro.DataDeCadastro
            };

            return Ok(resposta);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }
}
