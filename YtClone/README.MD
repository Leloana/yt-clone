1 - Criar Projeto
dotnet new webapi -n YtClone

2 - Instalar dependencias
    dotnet add package Microsoft.EntityFrameworkCore.SqlServer
    dotnet add package Microsoft.EntityFrameworkCore.Design

    Microsoft.EntityFrameworkCore.SqlServer: É o provedor que permite que o EF Core se conecte a um banco de dados SQL Server (comum na AWS). Se você for usar PostgreSQL, instale Npgsql.EntityFrameworkCore.PostgreSQL.
    Microsoft.EntityFrameworkCore.Design: Contém as ferramentas para criar as migrations


3 - Criar Models do banco de dados

4 - Criar o Contexto do Banco de Dados (DbContext) 


5 - Criar o banco de dados AWS usando mySql
    usuario : admin
    senha : ytclone-db1
    Criar um grupo de seguranca para acessar a porta com meu pc
    Atualizar o arquivo appsettings, para incluir o banco
    "DefaultConnection": "Server=ytclone-db.caxogiussuk4.us-east-1.rds.amazonaws.com,1433;Database=ytclone-db;User Id=admin;Password=ytclone-db1;TrustServerCertificate=True;"
    
6 - Modificar o Program.cs

7 - Criar Controllers

8 - Gerar Arquivos de Migracao : 
    dotnet ef migrations add NomeDaMigracao

9 - Executar a Migracao : 
    dotnet ef database update


Banco de dados:

[Usuario]
  ↳ 1:N [Video]
  ↳ 1:N [Comentario]
  ↳ 1:N [AvaliacaoVideo]
  ↔ M:N [Seguimento] (auto-relacionamento)

[Video]
  ↳ 1:N [Comentario]
  ↳ 1:N [AvaliacaoVideo]

Usuario: 
    id Nome
    string Senha
    
Segue:
    id do Usuario_seguidor
    id do Usuario_seguido

Videos:
    string Titulo
    string Descricao
    int Likes
    int Deslikes
    id do Usuario_criador

Comentarios:
    id do Usuario_comentando
    id do Video_comentado

Likes:
    id do Usuario_curtiu
    id do Video_curtido


Funcoes:

USUARIO:
    1 - Listar Videos por Usuario
    2 - Listar Seguidores do usuario
    3 - Listar quem o Usuario esta seguindo
    4 - Listar Videos curtidos pelo usuario

VIDEO:
    1 - Listar Curtidas por Video
    2 - Listar Comentarios por Video



