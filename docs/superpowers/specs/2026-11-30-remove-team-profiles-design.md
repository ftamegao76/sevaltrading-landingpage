# Design: remover perfis da equipe

## Intenção
Retirar Renata Porteiro e Diego Cabral da seção “Our Team”, conforme pedido, mantendo Felipe como único integrante exibido e centralizando seu cartão.

## Abordagens consideradas
- Remover os dois perfis e deixar Felipe na primeira coluna da grade atual. É a menor alteração, mas deixa duas colunas vazias no desktop.
- Remover os dois perfis e centralizar o cartão de Felipe. É a opção escolhida por manter a seção equilibrada com um único cartão.

## Escopo
- Remover os registros de Renata e Diego do array `team` em `src/App.tsx`, incluindo dados usados nos cartões e diálogos de perfil.
- Manter a seção “Our Team”, seu título, o perfil e os dados de Felipe.
- Ajustar `.team-grid` em `src/index.css` para centralizar o cartão restante no desktop; em telas móveis, manter o cartão ocupando a largura disponível.

## Fora do escopo
Não alterar outras seções, textos, dados de contato ou imagens do site.
