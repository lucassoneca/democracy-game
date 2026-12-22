# Despacha, Brasília!

Jogo educativo 3D sobre os Três Poderes. A população traz demandas, e você precisa levar cada uma a quem pode resolver, antes que o prazo acabe.

**[Jogar no navegador](https://undfavancabsb.vercel.app/)**

![Jogador entregando uma demanda no Palácio do Planalto](docs/gameplay.gif)

## Como funciona

- São 28 missões e 5 destinos: Planalto, Câmara, Senado, STF e governos locais.
- Quatro missões passam por várias etapas, como a tramitação de uma lei na Câmara, no Senado e na Presidência.
- Quando você erra, o personagem explica o que o cargo dele faz e por que não pode atender, **sem entregar a resposta**.
- O Guia dos Cargos (tecla `G`) resume as funções de cada instituição.

| Tecla | Ação |
|---|---|
| `WASD`, setas ou clique | Mover |
| `Espaço` / `E` | Pegar ou entregar |
| `1` `2` `3` | Escolher a comanda |
| `Shift` | Correr |
| `H` / `G` / `C` / `M` | Dica / Guia / Câmera / Som |

## Rodando localmente

Abra o `index.html` no navegador. Não há instalação nem build, mas a Three.js vem de um CDN e precisa de internet.

## Por dentro

JavaScript puro, Three.js e Web Audio API. Cenário, personagens e sons são gerados por código.

| Arquivo | Responsabilidade |
|---|---|
| `data.js` | Conteúdo educativo: cargos, missões, dicas e explicações |
| `world.js` | Cenário 3D, personagens e partículas |
| `game.js` | Regras, pontuação, controles e interface |
| `audio.js` | Música e efeitos sonoros |

Para criar uma missão, basta adicionar um item em `demands`, no `data.js`.
