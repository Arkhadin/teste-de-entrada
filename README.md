# Teste de entrada da Dynamo

Um projeto pequeno, com três tarefas em ordem de dificuldade. Você faz sozinho, no seu ritmo, e vai até onde conseguir: parar na tarefa 1 ou na 2 também é um resultado.

O projeto imita um pedaço de um sistema de ordens de serviço (OS): um número de OS e um orçamento. Tudo aqui é dado de demonstração.

## As regras

- **Sozinho, e pode usar IA** (ChatGPT, Gemini, Copilot, Claude e parecidos), documentação oficial e busca na internet. Quem conduz é você: você diz à IA o que fazer, confere o que ela devolve e entende cada linha que entrega.
- **Dúvidas por escrito**, num comentário na issue da tarefa, com o comando que você rodou e a saída inteira. Marque `@acn3to`. Perguntar bem conta a favor.
- **Depois da entrega você explica o que fez**, por áudio, com as suas palavras: o que cada teste conferia, por que falhava, e o que você pediu à IA, se usou. Entregar sem saber explicar não conta.
- O teste não é promessa de vaga. Serve para os dois lados verem como é trabalhar junto.

## O que você precisa

| Para | Instale | Confira |
|---|---|---|
| Todas as tarefas | [Git](https://git-scm.com/downloads) | `git --version` |
| Todas as tarefas | [Node.js](https://nodejs.org/pt/download) 22 ou mais novo | `node -v` |
| Todas as tarefas | Uma conta no [GitHub](https://github.com) | |
| Só a tarefa 3 | [Docker](https://docs.docker.com/get-started/get-docker/) (no Windows, o Docker Desktop com WSL 2) | `docker compose version` |

Funciona em Linux, macOS e Windows. Não precisa pagar nem assinar nada.

## Como começar

1. Faça um **fork** deste repositório para a sua conta (botão **Fork**, no alto da página). [Como fazer um fork](https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo).
2. No seu fork, abra a aba **Actions** e clique no botão verde que habilita os workflows. Sem isso você não vê os checks no seu fork.
3. Clone o **seu fork** e entre na pasta:

   ```
   git clone https://github.com/SEU-USUARIO/teste-de-entrada.git
   cd teste-de-entrada
   ```

4. Instale as dependências e rode os testes:

   ```
   npm ci
   npm test
   ```

   Um teste falha. É de propósito: é a tarefa 2.

## As tarefas

Cada tarefa é uma issue deste repositório, com o que fazer e a "Verificação" que diz quando está feita.

| Tarefa | O que é | Como você sabe que acabou |
|---|---|---|
| [1. Rodar](../../issues/1) | Preparar a máquina e rodar os testes | Você colou a saída num comentário da issue |
| [2. Corrigir](../../issues/2) | Consertar o número da OS | O check `tarefa-2` fica verde |
| [3. Banco](../../issues/3) | Subir o banco e consertar um teste que falha às vezes | O check `tarefa-3` fica verde |

### Segunda etapa

Só para quem terminou as três e recebeu o convite. É uma tarefa mais parecida com o dia a dia: chega o relato de quem usa, sem teste apontando o erro, e a entrega passa por uma revisão nossa.

| Tarefa | O que é | Como você sabe que acabou |
|---|---|---|
| [4. Busca](../../issues/5) | Reproduzir com um teste um defeito da busca do catálogo, corrigir e responder à revisão | O check `tarefa-4` fica vermelho no commit do teste e verde no da correção |

## Como entregar

1. Crie uma branch no seu fork: `git switch -c minha-entrega`.
2. Faça a mudança, confira com os testes e grave: `git add -A` e `git commit -m "o que você mudou"`.
3. Envie: `git push -u origin minha-entrega`.
4. Abra um **pull request** do seu fork para a branch `main` de `dynamo-tec/teste-de-entrada`. No texto, diga o que mudou e por quê.
5. Para a tarefa 3, continue na mesma branch e dê `git push` de novo: o mesmo pull request se atualiza.

Os checks `tarefa-2` e `tarefa-3` rodam a cada push. Você os vê na aba **Actions** do seu fork. No pull request, a primeira rodada pode esperar uma liberação nossa; a do seu fork não espera.

Enquanto a tarefa 3 não estiver feita, o `tarefa-3` fica vermelho. É o esperado. A `main` deste repositório também fica vermelha, de propósito.

## Os comandos

| Comando | O que faz |
|---|---|
| `npm test` | Roda os testes que só precisam do Node (tarefas 1 e 2) |
| `docker compose up -d --wait` | Sobe o banco Postgres na porta 5435 (tarefa 3) |
| `npm run test:db` | Roda uma vez o teste que usa o banco |
| `npm run test:db:20` | Roda esse teste 20 vezes seguidas e para na primeira falha |
| `docker compose down` | Desliga o banco quando você terminar |
| `npm run test:catalog` | Roda os testes da busca do catálogo (tarefa 4) |

## Se travar

- **`npm ci` falha:** confira `node -v`. Precisa ser 22 ou mais novo.
- **`npm run test:db` dá `ECONNREFUSED`:** o banco não está no ar. Rode `docker compose up -d --wait` e confira com `docker compose ps`.
- **A porta 5435 já está em uso:** outro programa está nela. Feche esse programa ou pergunte na issue.
- **Qualquer outra coisa:** comente na issue da tarefa, com o comando e a saída inteira.
