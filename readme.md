# Prontucar

Sistema para controle de carro: quilometragem, gastos, manutenções e revisões.
Feito com .NET 10, ASP.NET Core (controllers) e PostgreSQL (ainda não configurado).

## Árvore de caminhos

```
prontucar/
├── prontucar.slnx                        # Solução: agrupa os projetos
├── README.md
└── src/
    ├── prontucar.api/                    # Entrada HTTP
    │   ├── ControleDeQuilometragem/
    │   │   ├── QuilometragemController.cs        # Endpoints
    │   │   └── RegistroQuilometragemRequest.cs   # Formato do JSON recebido
    │   ├── Properties/                   # Configurações de execução local
    │   ├── appsettings.json              # Configurações da aplicação
    │   ├── Program.cs                    # Ponto de partida da API
    │   └── prontucar.api.csproj          # Dependências do projeto
    ├── prontucar.services/               # Casos de uso e regras que consultam dados
    ├── prontucar.repository/             # Acesso ao banco
    └── prontucar.domain/                 # Entidades e regras essenciais
        └── ControleDeQuilometragem/
            └── RegistroQuilometragem.cs
```

As pastas `bin/` e `obj/` são geradas pelo build e não aparecem na árvore.

## Organização por módulo

Cada módulo tem uma pasta com o mesmo nome em cada camada onde tiver código.
Exemplo: `ControleDeQuilometragem/`.

## Referências entre projetos

| Projeto      | Referencia           |
|--------------|----------------------|
| `api`        | services, repository |
| `services`   | repository, domain   |
| `repository` | domain               |
| `domain`     | nenhum               |

## Como rodar

Na pasta `prontucar`:

```bash
dotnet build
dotnet run --project src/prontucar.api --urls http://localhost:5050
```

## Endpoint disponível

`POST http://localhost:5050/api/quilometragens`

```json
{
  "carroId": 1,
  "data": "2026-12-22",
  "quilometragem": 45000,
  "observacao": "Primeiro registro"
}
```

- `200`: registro válido (ainda não é salvo)
- `400`: dados inválidos, como quilometragem negativa

## Ainda falta

- Service do controle de quilometragem
- Banco de dados PostgreSQL
- Testes em `tests/prontucar.tests`