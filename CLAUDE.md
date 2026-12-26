# Prontucar

API em .NET 10 para controle de carro. É um projeto de estudo: o autor vem do Node e está aprendendo C#.

## Como trabalhar

- Responda em português, com linguagem simples. Compare com Node/Express quando ajudar.
- Explique o porquê das mudanças.
- Prefira a solução simples. Só crie interfaces e abstrações quando houver um motivo concreto.
- Quando houver um plano em andamento (ex.: `plano-carros.md`), quem escreve o código é o autor. Oriente e valide; só implemente se ele pedir.

## Branches

O Claude cria as branches, sempre a partir da `main` atualizada, antes de começar uma tarefa. Não trabalhe direto na `main`.

Formato: `tipo/descricao-curta`, em minúsculas, sem acento e com hífens.

| Tipo | Uso | Exemplo |
|---|---|---|
| `feature/` | Funcionalidade nova | `feature/login` |
| `bugfix/` | Correção de bug | `bugfix/email-repetido` |
| `hotfix/` | Correção urgente em produção | `hotfix/erro-no-login` |
| `refactor/` | Melhoria sem mudar o comportamento | `refactor/renomear-arquivos` |
| `docs/` | Documentação | `docs/atualizar-readme` |
| `test/` | Testes | `test/validacao-de-senha` |
| `chore/` | Configuração e dependências | `chore/atualizar-pacotes` |

## Commits

- Mensagem curta, em português, dizendo o que o commit faz: "Impede emails repetidos".
- Sem linha de coautoria do Claude.
- Use o email `noreply` do GitHub, já configurado neste repositório.
- Só faça commit, push ou merge quando o autor pedir.
- Nunca envie `.env`, senhas ou chaves. Segredos da API ficam no `user-secrets`.

## Estrutura

- `backend/src/prontucar.api`: controllers, requests, responses e `Program.cs`
- `backend/src/prontucar.service`: regras (`UsuarioService`)
- `backend/src/prontucar.infrastructure`: `ProntuCarDbContext`, migrations e `PasswordHasher`
- `backend/src/prontucar.domain`: entidades

- `frontend`: telas em React (JavaScript) com Vite. As chamadas à API ficam em `src/api.js`

O `docker-compose.yml` e o `.env` ficam na raiz.

Referências do backend: `api → service → infrastructure → domain`. A `api` também referencia `infrastructure` e `domain`.

## Convenções do código

- Classes que fazem trabalho chegam pelo construtor e são registradas no `Program.cs`.
- Acesso ao banco é assíncrono, e o nome do método termina em `Async`.
- Datas são salvas em UTC (`DateTime.UtcNow`).
- A API nunca devolve a entidade `Usuario`, porque ela contém o hash da senha. Use uma classe de response.

## Comandos

```bash
docker compose up -d postgres             # só o banco (na raiz)
docker compose up -d --build              # banco, API e telas (na raiz)

cd backend
dotnet build prontucar.slnx               # compilar
dotnet run --project src/prontucar.api    # API em http://localhost:5049

# migrations (em backend/)
dotnet ef migrations add NomeDaMudanca -p src/prontucar.infrastructure -s src/prontucar.api
dotnet ef database update -p src/prontucar.infrastructure -s src/prontucar.api
```

```bash
cd frontend
npm install
npm run dev                               # telas em http://localhost:5173
```

Os containers usam as mesmas portas do `dotnet run` e do `npm run dev`: não rode os dois jeitos ao mesmo tempo.

Ao testar no banco local, apague só os registros criados pelo teste.
