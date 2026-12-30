using Microsoft.EntityFrameworkCore;
using prontucar.domain.carro;
using prontucar.infrastructure.Database;

namespace prontucar.service.carro;

public class CarroService(ProntuCarDbContext db)
{
    private const int AnoMinimo = 1950;

    public async Task<Carro> CadastrarAsync(Guid usuarioId, string marca, string modelo, string finalPlaca, int ano, int kmAtual)
    {
        if (string.IsNullOrWhiteSpace(marca))
        {
            throw new ArgumentException("A marca não pode ser vazia");
        }

        if (string.IsNullOrWhiteSpace(modelo))
        {
            throw new ArgumentException("O modelo não pode ser vazio");
        }

        if (string.IsNullOrWhiteSpace(finalPlaca))
        {
            throw new ArgumentException("O final da placa não pode ser vazio");
        }

        // Padroniza antes de validar, para aceitar " 3i43 " e salvar "3I43"
        finalPlaca = finalPlaca.Trim().ToUpperInvariant();

        if (!FinalDePlacaValido(finalPlaca))
        {
            throw new ArgumentException("O final da placa deve ter 4 caracteres, como 3143 ou 3I43");
        }

        // As montadoras vendem o modelo do ano seguinte, por isso o + 1
        var anoMaximo = DateTime.UtcNow.Year + 1;
        if (ano < AnoMinimo || ano > anoMaximo)
        {
            throw new ArgumentException($"O ano deve estar entre {AnoMinimo} e {anoMaximo}");
        }

        if (kmAtual < 0)
        {
            throw new ArgumentException("A quilometragem não pode ser negativa");
        }

        var carro = new Carro(usuarioId, marca.Trim(), modelo.Trim(), finalPlaca, ano, kmAtual);

        db.Carros.Add(carro);
        await db.SaveChangesAsync();

        return carro;
    }

    public async Task<List<Carro>> ListarAsync(Guid usuarioId)
    {
        // O Where separa os dados de cada pessoa. Sem ele, todos veriam os carros de todos
        return await db.Carros
            .Where(c => c.UsuarioId == usuarioId)
            .OrderBy(c => c.DataDeCadastro)
            .ToListAsync();
    }

    // Placa antiga: 3143. Placa Mercosul: 3I43. Só o segundo caractere pode ser letra.
    private static bool FinalDePlacaValido(string finalPlaca)
    {
        return finalPlaca.Length == 4
            && char.IsAsciiDigit(finalPlaca[0])
            && char.IsAsciiLetterOrDigit(finalPlaca[1])
            && char.IsAsciiDigit(finalPlaca[2])
            && char.IsAsciiDigit(finalPlaca[3]);
    }
}
