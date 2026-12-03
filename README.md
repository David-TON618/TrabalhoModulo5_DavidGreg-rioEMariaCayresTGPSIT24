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

O registo de trabalho deve ser preenchido pelos dois elementos do grupo, com as datas e tarefas efetivamente realizadas em cada sessão.

Revisão da funcionalidade do colega
-----------------------------------

Cada elemento deve acrescentar aqui a sua própria revisão (4 a 6 linhas) da funcionalidade desenvolvida pelo colega. As revisões devem ser escritas pelos próprios elementos do grupo.
