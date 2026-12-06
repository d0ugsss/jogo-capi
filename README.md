# Capi Enfermagem

Feito para a Enfermeira Tata.

**Jogar:** https://d0ugsss.github.io/jogo-capi/

No iPhone, abra o link no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". O jogo passa a abrir pelo ícone, como um app.

Jogo de estudo (PWA) com sessões de 10 questões, pontos, níveis A–H e Mestre, ofensiva diária, revisão espaçada e os desafios Relâmpago, Plantão Crítico e Simulado.
Funciona offline depois do primeiro acesso e salva o progresso no próprio aparelho.

## Rodar e publicar

```bash
npm install
npm run check   # valida o banco de questões
npm run build   # gera a pasta dist/
```

A pasta `dist/` é um site estático. Ela é publicada no branch `gh-pages`, que o GitHub Pages serve.

## Onde fica cada coisa

- `src/config.ts` — pontos, metas de nível, tamanho da sessão, revisão espaçada. Também `APP.mensagensNivel`, para mensagens pessoais ao subir de nível (ex.: `{ B: 'Orgulho de você!' }`).
- `src/data/catalogo.ts` — menus, temas e o nível que libera cada tema.
- `src/data/banco/` — questões escritas, com fonte. Na múltipla escolha, a PRIMEIRA opção é a correta (o app embaralha).
- `src/data/geradores/` — questões de cálculo e escores geradas com números novos a cada vez.
- `public/img/` — ilustrações. Enquanto um arquivo não existir, o app mostra o desenho provisório.
  Nomes esperados: `capi-base.png`, `capi-acerto.png`, `capi-erro.png`, `capi-pensando.png`, `capi-nivel.png`,
  `capi-ofensiva.png`, `capi-descanso.png`, `capi-revisao.png`, `capi-tchau.png`, `capi-preocupada.png`, `abertura.png`,
  `menu-fundamentos.png`, `menu-medicacao.png`, `menu-urgencia.png`, `menu-casos.png`, `menu-clinica.png`,
  `menu-ciclos.png`, `menu-coletiva.png`, `menu-gestao.png`, `nivel-a.png` … `nivel-h.png`, `nivel-mestre.png`.
- `public/icons/` — ícones do app (gerados por `scripts/icones.mjs`; trocar pelo `icone-app.png` quando chegar).

- `public/musica/` — trilhas em domínio público (CC0, OpenGameArt): lo-fi de Holizna e "Time Constraints" de tapatilorenzo.

O jogo é educativo e não substitui o protocolo da instituição.
