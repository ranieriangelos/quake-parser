Parser de Logs de Quake 3 Arena desenvolvido em TypeScript.

O projeto lê o arquivo 'games.log', separa as partidas e identifica os jogadores e as mortes de cada partida.

## Funcionalidades

- Leitura do arquivo 'games.log'
- Separa os jogos
- Contagem total de kills por jogo
- Identificação dos jogadores
- Contagem de kills por jogador
- Contagem de Mortes causadas pelo '<world>'
- Ranking geral de jogadores
- API para consultar um jogo pelo ID
- API para consultar o ranking geral

## Tecnlogogias

- NodeJs
- TypeScript
- Express
- Git

## Estrutura

src/
├── controllers/
│   └── GameController.ts
├── models/
│   └── Game.ts
├── parser/
│   └── QuakeLogParser.ts
├── router/
│   └── GameRouter.ts
├── services/
│   ├── GameService.ts
│   └── RankingService.ts
├── index.ts
└── server.ts

## Como executar

# Instale as dependencias

npm install

# Para executar o servidor

npm run dev

# Para gerar o build

npm run build

# Executar e acessar os relatórios

npx tsx src/index.ts

O Relatório apresenta o ID da partida, total de Kills, jogadores e kills de cada jogador
Também é apresentado o ranking geral de kills

## Utilizar a API e buscar resultados de partidas e rankings

# Partida
ex: http://localhost:3000/games/7
# Ranking
http://localhost:3000/ranking


## Regras do Parser

Quando um personagem morre por conta do <world> o totalKills do jogador é subtraído -1
O <world> nao é considerado um personagem, portanto nao aparece na lista de jogadores
O QuakeLogParser é respon´savel por interpretar o arquivo de log e transformar as informações em objetos Game
O GameService concentra as operações relacionadas aos jogos
o RankingService reúme as Kills de todos os jogos e gera o ranking geral
O GameCOntroller recebe as requisições da API e retorna os resultados
O GameRouter define as rotas disponíveis

Ranieri Angelos