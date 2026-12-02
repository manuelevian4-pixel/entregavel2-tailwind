# Entregável 2 – Design System com Tailwind

Nesse projeto eu criei uma biblioteca de componentes em React usando Vite e estilizei tudo com Tailwind CSS. A ideia foi fazer componentes que mudam de visual de acordo com as props que eu passo.

## Como rodar o projeto
npm install
npm run dev

## O que eu fiz

**Parte 1:** instalei o Tailwind no projeto Vite e configurei o `tailwind.config.js` pra ele procurar as classes dentro da pasta `src`.

**Parte 2:** criei os componentes `Button`, `Badge`, `Input` e `Card` dentro da pasta `src/components`. O Button, por exemplo, muda de cor com a prop `variant` (`primary`, `secondary`, `danger`, `outline`) e de tamanho com a prop `size`. O Input mostra uma mensagem em vermelho quando recebe a prop `error`. O Card eu refiz usando só classes do Tailwind.

**Parte 3:** fiz o componente `Alert` com as variantes `success`, `error` e `warning`. Cada uma muda a cor do fundo e do texto.

Pra fazer as variações eu coloquei as classes de cada uma dentro de um objeto e usei a biblioteca `clsx` pra juntar tudo. Tentei pensar em usar `bg-${cor}-500`, mas descobri que o Tailwind não reconhece classe montada assim, porque ele só gera as classes que encontra escritas inteiras no código. Por isso escrevi os nomes completos.

## Parte 4 – Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

O que eu achei de vantagem:
- O estilo fica dentro do próprio componente. Não preciso ficar trocando entre o arquivo `.jsx` e o `.css`, nem inventar nome de classe.
- Não tem problema de uma classe de um arquivo bagunçar outro componente, coisa que acontece no CSS normal.
- As cores e espaçamentos seguem um padrão, então a interface fica mais organizada. Como eu estudo design, achei parecido com usar um guia de estilo.
- Fazer variações com props ficou bem fácil, é só trocar as classes.
- O CSS final fica menor, porque o Tailwind só gera o que foi usado.

O que eu achei de desvantagem:
- O código fica cheio de classe no `className` e às vezes fica difícil de ler.
- No começo é preciso decorar os nomes das classes.
- Classe dinâmica não funciona do jeito que parece que deveria (o caso do `bg-${cor}-500`).
- Quem gosta de deixar HTML e CSS separados pode achar mais confuso.

No geral, achei que o Tailwind funciona muito bem com React, porque quando eu crio um componente reutilizável as classes ficam todas lá dentro e no resto do projeto eu só passo as props. Isso resolve boa parte do problema do código poluído.