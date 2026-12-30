namespace prontucar.api.meucarro;

public class MeuCarroResponse
{
    public required List<CarroResponse> Carros { get; init; }
}

public class CarroResponse
{
    public required Guid Id { get; init; }
    public required string Nome { get; init; }
    public string? Carroceria { get; init; } // escolhe o desenho: "hatch" ou "picape". Sem ela, a tela usa o hatch
    public required int KmAtual { get; init; }
    public DestaqueResponse? Destaque { get; init; } // null enquanto não houver cuidados no banco
    public required List<CuidadoResponse> ProximosCuidados { get; init; }
    public GastosDoMesResponse? GastosDoMes { get; init; } // null enquanto não houver gastos no banco
}

// O cuidado mais urgente, mostrado no topo da tela
public class DestaqueResponse
{
    public required string Titulo { get; init; }
    public required string Nome { get; init; }
    public required int FaltamKm { get; init; }
    public required int KmDaUltimaVez { get; init; }
    public required int KmDaProximaVez { get; init; }
    public required DateOnly DataPrevista { get; init; }
    public required string TextoDoBotao { get; init; }
}

// Cada cuidado vence por km ou por data: um dos dois "Faltam" vem null
public class CuidadoResponse
{
    public required string Tipo { get; init; } // escolhe o ícone: "ipva", "pneus", "oleo"...
    public required string Nome { get; init; }
    public int? FaltamKm { get; init; }
    public int? FaltamDias { get; init; }
    public required DateOnly Data { get; init; }
    public int? PercentualDoAnel { get; init; }
    public decimal? Valor { get; init; }
}

public class GastosDoMesResponse
{
    public required int Mes { get; init; }
    public required int Ano { get; init; }
    public required decimal Total { get; init; }
    public required decimal PorKm { get; init; }
    public required decimal KmPorLitro { get; init; }
}
