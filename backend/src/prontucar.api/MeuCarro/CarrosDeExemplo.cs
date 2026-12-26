namespace prontucar.api.meucarro;

// Dados de exemplo (mock), iguais aos do protótipo. Apagar quando os carros vierem do banco.
public static class CarrosDeExemplo
{
    public static readonly List<CarroResponse> Lista =
    [
        new()
        {
            Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
            Nome = "Honda Fit 2015",
            Carroceria = "hatch",
            KmAtual = 84320,
            Destaque = new()
            {
                Titulo = "O Fit pede óleo novo em 380 km",
                Nome = "Óleo",
                FaltamKm = 380,
                KmDaUltimaVez = 74700,
                KmDaProximaVez = 84700,
                DataPrevista = new DateOnly(2027, 1, 4),
                TextoDoBotao = "Já troquei"
            },
            ProximosCuidados =
            [
                new() { Tipo = "ipva", Nome = "IPVA 2027", FaltamDias = 22, Data = new DateOnly(2027, 1, 15), Valor = 1180.00m },
                new() { Tipo = "pneus", Nome = "Rodízio de pneus", FaltamKm = 3680, Data = new DateOnly(2027, 4, 8), PercentualDoAnel = 63 },
                new() { Tipo = "freio", Nome = "Fluido de freio", FaltamDias = 160, Data = new DateOnly(2027, 6, 2), PercentualDoAnel = 78 },
                new() { Tipo = "filtro", Nome = "Filtro de ar", FaltamKm = 5680, Data = new DateOnly(2027, 6, 4), PercentualDoAnel = 72 }
            ],
            GastosDoMes = new() { Mes = 12, Ano = 2026, Total = 895.20m, PorKm = 1.07m, KmPorLitro = 12.0m }
        },
        new()
        {
            Id = Guid.Parse("22222222-2222-2222-2222-222222222222"),
            Nome = "Fiat Strada 2021",
            Carroceria = "picape",
            KmAtual = 41900,
            Destaque = new()
            {
                Titulo = "A Strada quer rodízio em 900 km",
                Nome = "Pneus",
                FaltamKm = 900,
                KmDaUltimaVez = 32800,
                KmDaProximaVez = 42800,
                DataPrevista = new DateOnly(2027, 1, 16),
                TextoDoBotao = "Já fiz"
            },
            ProximosCuidados =
            [
                new() { Tipo = "ipva", Nome = "IPVA 2027", FaltamDias = 27, Data = new DateOnly(2027, 1, 20), Valor = 1940.00m },
                new() { Tipo = "oleo", Nome = "Troca de óleo", FaltamKm = 4100, Data = new DateOnly(2027, 4, 6), PercentualDoAnel = 59 },
                new() { Tipo = "freio", Nome = "Fluido de freio", FaltamDias = 310, Data = new DateOnly(2027, 10, 30), PercentualDoAnel = 58 },
                new() { Tipo = "filtro", Nome = "Filtro de ar", FaltamKm = 18100, Data = new DateOnly(2028, 3, 1), PercentualDoAnel = 9 }
            ],
            GastosDoMes = new() { Mes = 12, Ano = 2026, Total = 612.40m, PorKm = 0.58m, KmPorLitro = 11.4m }
        }
    ];
}
