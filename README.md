Music Collection

Aplicação web para gerir uma coleção de músicas: ver, adicionar (com capa do álbum), pesquisar, filtrar por género, marcar como favorita e apagar.

Trabalho do Módulo 5, TGPSIT24, por David Gregório e Maria Cayres.

Funcionalidades
Lista de músicas em cartões, com capa, nome, artista, género e duração
Adicionar uma música com upload opcional da capa (PNG ou JPEG, até 5 MB), com pré-visualização
Apagar uma música (com confirmação); a capa enviada por upload também é apagada
Marcar músicas como favoritas (guardado no browser) e filtrar por Liked
Filtrar por género e pesquisar por música ou artista
Contador de faixas e de minutos totais
Capa de reserva colorida com a inicial da música, quando não há imagem
Layout responsivo
Tecnologias
Parte	Tecnologias
Frontend (client)	React, Vite, CSS
Backend (server)	Node.js, Express, Multer, CORS
Dados	Ficheiro musicas.json
Estrutura do projeto
.
├── client/                 Frontend (React + Vite)
│   ├── public/covers/      Capas dos álbuns
│   └── src/
│       ├── components/
│       │   ├── Cover.jsx
│       │   ├── Estatisticas.jsx
│       │   ├── Filtros.jsx
│       │   ├── Formulario.jsx
│       │   ├── Item.jsx
│       │   └── Pesquisa.jsx
│       ├── utils/
│       │   ├── coverHelpers.js
│       │   └── formatTime.js
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
└── server/                 API (Express)
    ├── server.js
    └── musicas.json
Como executar

É preciso ter o Node.js instalado. O servidor e o frontend correm ao mesmo tempo, cada um no seu terminal.

1. Servidor
bash
cd server
npm install
node server.js

Deve aparecer Music API running on http://localhost:3000.

Se não existir, cria o ficheiro server/musicas.json com o conteúdo [].

2. Frontend

Noutro terminal:

bash
cd client
npm install
npm run dev

Abre o endereço que aparecer no terminal (normalmente http://localhost:5173).

API

Base: http://localhost:3000/api/musicas

Método	Rota	Descrição
GET	/api/musicas	Devolve todas as músicas
POST	/api/musicas	Cria uma música (multipart/form-data)
DELETE	/api/musicas/:id	Apaga uma música
Criar música

Campos do formulário:

Campo	Tipo	Obrigatório
name	texto	sim
artist	texto	sim
genre	texto	sim
duration	número (segundos, maior ou igual a 0)	sim
cover	ficheiro PNG ou JPEG, até 5 MB	não

Respostas: 201 com a música criada, ou 400 se faltarem campos ou forem inválidos.

Apagar música

Respostas: 204 se foi apagada, ou 404 se o id não existir.

Exemplo de música
json
{
  "id": 1,
  "name": "Nights",
  "artist": "Frank Ocean",
  "genre": "R&B",
  "duration": 307,
  "cover": "/covers/1796245620913.png"
}
Capas dos álbuns

O cartão escolhe a imagem por esta ordem:

A capa enviada por upload (campo cover)
Um ficheiro em client/public/covers/ com o nome da música em minúsculas, sem acentos e com - nos espaços, por exemplo slow-dancing-in-the-dark.jpg (aceita .jpg, .png, .jpeg e .webp)
Uma capa colorida com a inicial da música
Problemas comuns
"Failed to fetch": o servidor não está a correr. Arranca-o com node server.js e deixa esse terminal aberto.
"Cannot GET /" em localhost:3000: é normal, o servidor só serve a API. A app está em localhost:5173.
npm run dev dá "Missing script": estás na pasta errada. Entra na client.
A rota de apagar não funciona: reinicia o servidor depois de alterar o código.

Registo de trabalho
-------------------

### 2 de dezembro de 2026 - David

- Criei a estrutura inicial do projeto em React e preparei o servidor com Express.
- Configurei os dados das músicas em JSON e desenvolvi a rota GET para apresentar a coleção.
- Trabalhei na ligação entre o frontend e a API e comecei a implementar a apresentação das músicas.
- Desenvolvi o formulário para adicionar músicas e tratei do envio dos dados e das capas.

### 3 de dezembro de 2026 - David

- Reorganizei o código em componentes e ficheiros separados para tornar o projeto mais fácil de manter.
- Acrescentei a ordenação das músicas e melhorei a apresentação das capas quando não existe uma imagem disponível.
- Ajustei o CSS dos controlos e a animação do disco de vinil.
- Corrigi a validação da duração e melhorei a consistência dos géneros e a apresentação dos resultados.

*As entradas acima resumem o trabalho identificado nos commits de David. Outras sessões devem ser acrescentadas apenas quando corresponderem a trabalho efetivamente realizado.*

Opinião dos colegas
-------------------

### David sobre o trabalho da Maria

A Maria ficou responsável por algumas funcionalidades importantes da aplicação, nomeadamente a possibilidade de apagar músicas e marcar músicas como favoritas. Também desenvolveu a pesquisa, que permite encontrar músicas na coleção com mais facilidade, e contribuiu para o estilo visual da aplicação. Estas funcionalidades complementam o trabalho desenvolvido na API e ajudam a tornar a aplicação mais simples e agradável de utilizar. Gostei da forma como conseguimos juntar as nossas partes para construir uma aplicação funcional.

### Maria sobre o trabalho do David

O David ficou responsável por grande parte da estrutura e do funcionamento da aplicação. Desenvolveu a ligação entre o frontend e a API, incluindo as funcionalidades de apresentação e adição de músicas. Também organizou o código em vários componentes, o que tornou o projeto mais fácil de compreender e manter. Ao longo do desenvolvimento, acrescentou a ordenação, melhorou a apresentação das capas e corrigiu alguns problemas de validação. Considero que o trabalho dele foi importante para garantir que as diferentes partes da aplicação funcionassem em conjunto.
