# Casa Firme — página de vendas de uma barbearia clássica

![Rolagem da página: do hero com vídeo em preto e branco até o agendamento](docs/screenshots/scroll.gif)

Página de vendas para uma barbearia **fictícia**, feita como projeto de portfólio.
O conceito: **uma barbearia do século XX, contada como uma revista**. Fotografia em preto e branco,
navalha, toalha quente e tipografia editorial, com um acento dourado discreto sobre preto e cinza.

**Ver online:** https://patrickbrayam911.github.io/Projeto-barbeiro/

| A casa | Quem faz |
|---|---|
| ![Apresentação da casa e faixa com o emblema, citação e close da navalha](docs/screenshots/a-casa.jpg) | ![Retratos dos barbeiros Augusto Lima e Bento Rocha](docs/screenshots/equipe.jpg) |
| **Serviços** | **Agendamento** |
| ![Lista de serviços com duração e preço](docs/screenshots/servicos.jpg) | ![Formulário de agendamento com serviço, barbeiro, dia e horário](docs/screenshots/agendamento.jpg) |

![Versão mobile: hero, equipe e agendamento](docs/screenshots/mobile.jpg)

## Destaques

- **Agendamento que funciona de verdade na página.** O visitante escolhe o serviço, o barbeiro, um dos
  próximos dias de funcionamento (terça a sábado) e um horário livre. Os horários ocupados são fictícios,
  mas estáveis para o mesmo dia e barbeiro. Há mensagem de erro, resumo ao vivo e uma confirmação que deixa
  claro que nada foi enviado.
- **Hero com vídeo em preto e branco** e fumaça em CSS por cima. O vídeo não toca sozinho quando o sistema
  pede movimento reduzido e sempre pode ser pausado.
- **Uma única animação de entrada.** O título do hero aparece palavra por palavra, com desfoque (adaptado do
  `BlurText` do [React Bits](https://github.com/DavidHDev/react-bits)). O resto da página fica parado, sem
  efeitos espalhados.
- **Revisão de design com a skill [impeccable](https://github.com/pbakaus/impeccable).** A crítica apontou
  texto de 7 a 9 px, contraste abaixo de 4,5:1, uma mesma pessoa apresentada como dois barbeiros e um
  `mailto` no lugar do agendamento. Tudo isso foi corrigido.
- **Acessível:** contraste AA em todo o texto, foco visível, link "pular para o conteúdo", `header`/`main`/`footer`
  semânticos, áreas de toque de 44 px e formulário com `fieldset`, `legend` e avisos para leitor de tela.

## Números (build de produção)

| | Antes | Depois |
|---|---|---|
| Mídia (fotos + vídeo) | 14,6 MB | 1,4 MB |
| Menor texto da página | 7 px | 12 px |
| Contraste mais baixo do texto | 2,9:1 | 4,5:1 ou mais |

JS 119 kB e CSS 4 kB (gzip). As fotos são WebP com `srcset` e carregamento tardio. O vídeo foi
recodificado sem a faixa de áudio, e o pôster é o primeiro quadro do próprio vídeo.

## Stack

- [React 19](https://react.dev) + TypeScript
- [Vite 8](https://vite.dev)
- [Motion](https://motion.dev) para a animação do título
- CSS puro com variáveis (cores, espaçamento e curvas de animação)
- oxlint · GitHub Pages (branch `gh-pages`)
- ffmpeg e Pillow para otimizar a mídia

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:5173/Projeto-barbeiro/
npm run build     # checagem de tipos + build estático em dist/
npm run preview   # serve o build
npm run lint      # oxlint
```

Para publicar, o conteúdo de `dist/` vai para a raiz da branch `gh-pages`.

## Estrutura

```
src/
├─ App.tsx            # seções da página
├─ App.css            # estilos das seções e layout responsivo
├─ index.css          # variáveis de cor e tipografia, estilos base
├─ data.ts            # serviços, equipe, horários e endereço (tudo fictício)
└─ components/        # BookingForm, HeroVideo, BlurText, Arrow
public/
├─ media/             # versões otimizadas (WebP e MP4) usadas pela página
└─ *.jpeg, *.mp4      # originais, preservados
docs/screenshots/     # imagens deste README
```

## Créditos

Projeto de portfólio por **Patrick Borges**. Casa Firme é uma barbearia fictícia: endereço, telefone,
preços, equipe e horários são inventados, e o agendamento não envia nada. Fotos e vídeo gerados com IA.
