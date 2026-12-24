# 1. Compila o projeto (imagem grande, com o SDK)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app
COPY . .
RUN dotnet publish src/prontucar.api -c Release -o /publicado

# 2. Roda a API (imagem menor, só com o necessário)
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /publicado .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "prontucar.api.dll"]
