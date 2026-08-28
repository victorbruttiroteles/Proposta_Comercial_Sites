# Design Spec — Redesign "Editorial de Agência"
**Projeto:** proposta-comercial-v2  
**Data:** 2026-06-01  
**Direção estética:** Editorial de Agência (Luxury / Awwwards)  
**Stack:** React + Framer Motion + CSS Modules  

---

## 1. Fundação Visual

### Tokens CSS globais (`src/index.css`)

```css
--bg:      #080808
--bg2:     #0e0e0e
--surface: #131313
--border:  rgba(245,240,232,0.08)
--accent:  #d4ff00
--text:    #f5f0e8
--muted:   #6b6560
--card:    #111111
```

### Tipografia

| Papel | Fonte | Variações |
|---|---|---|
| Display / Títulos | Cormorant Garamond | 300, 400, 700, 700 italic |
| Corpo / UI | DM Sans | 300, 400, 500 |

Import Google Fonts em `index.css`:
```
Cormorant+Garamond:ital,wght@0,300;0,400;0,700;1,400;1,700
DM+Sans:wght@300;400;500
```

### Textura de grain

SVG noise filter aplicado como pseudo-elemento `::after` em `body` com `opacity: 0.025`, `pointer-events: none`, `position: fixed`, cobrindo toda a viewport. Contribui para a atmosfera premium sem impactar legibilidade.

---

## 2. Nav (`Nav.jsx` + `Nav.module.css`)

- `position: fixed; top: 0; z-index: 100; width: 100%`
- Estado inicial: `background: transparent`
- Após 60px de scroll: `background: rgba(8,8,8,0.92); backdrop-filter: blur(16px)` + linha `1px solid border` na base
- Transição via `useScroll` do Framer Motion ou `useEffect` com `window.addEventListener('scroll')`
- **Esquerda:** `VICTOR ROTELES` — Cormorant Garamond, 13px, letter-spacing 5px, maiúsculo, cor `text`
- **Direita:** `Proposta Comercial · 2026` — DM Sans, 11px, muted
- Entrada: `motion.nav` com `initial={{ opacity:0, y:-8 }}` → `animate={{ opacity:1, y:0 }}`, duration 0.6s

---

## 3. Hero (`Hero.jsx` + `Hero.module.css`)

### Camadas (frente → fundo)

| z | Elemento | Detalhe |
|---|---|---|
| 3 | Conteúdo textual | Position relative |
| 2 | Grain overlay | opacity 3%, fixed, pointer-events none |
| 1.5 | Gradiente de cobertura | `linear-gradient(to right, #080808 40%, transparent 100%)` |
| 1 | Foto Victor (`/foto-victor.jpg`) | `objectFit: cover`, `objectPosition: center top`, desaturada 20%, escala 110% |
| 0 | Fundo `#080808` | |

### Parallax

```js
// useScroll + useTransform do Framer Motion
const { scrollY } = useScroll()
const photoY = useTransform(scrollY, [0, 600], [0, 180])
// aplicado como style={{ y: photoY }} na div da foto
```

### Tipografia

```
eyebrow:   "Web Sites & Marketing Digital"
           DM Sans, 11px, letter-spacing 5px, uppercase, accent

título linha 1:  "PROPOSTA"
                 Cormorant Garamond 900, clamp(64px,10vw,128px), text (creme)
                 letter-spacing -4px, line-height 0.9

título linha 2:  "COMERCIAL"
                 Cormorant Garamond 900 italic, mesmo tamanho, accent (#d4ff00)

sub:  "Especialista em Web Sites e Marketing Digital..."
      DM Sans 300, 16px, muted, max-width 480px, line-height 1.7

Entradas: fadeUp staggeradas (0.2s, 0.4s, 0.6s, 0.8s)
```

### CTAs

- **Primary:** fundo `accent`, cor `#000`, DM Sans 700, 13px, uppercase, letter-spacing 1px, padding 16px 32px, sem border-radius
- **Ghost:** border `1px solid rgba(245,240,232,0.15)`, cor `text`, mesmas medidas; hover → border-color accent, fundo `accent/5%`

### Scroll indicator

Linha vertical 1px accent com animação `scaleY 0→1→0` em loop, 2s, abaixo dos botões.

---

## 4. Ticker (`Ticker.jsx` + `Ticker.module.css`)

- Rail `overflow: hidden`, conteúdo duplicado para loop infinito
- Itens separados por `✦` em accent
- Fonte: Cormorant Garamond italic, 18px, text/60%
- Animação: `@keyframes marquee` translateX `0 → -50%`, 30s linear infinite
- Background: `bg2 #0e0e0e`, padding vertical 20px

---

## 5. About (`About.jsx` + `About.module.css`)

### Layout

Grid `1fr 1fr`, gap 80px, padding 120px 48px. Ordem: texto à esquerda, imagem à direita.

### Imagem

- Container `aspect-ratio: 3/4`, `max-width: 400px`
- `clip-path: polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%)` — corte diagonal no canto inferior direito
- Foto com `filter: grayscale(15%) contrast(1.05)`
- **Badge:** `position: absolute; bottom: -20px; right: -20px` — fundo accent, cor #000, Cormorant 900, "5+" em 32px + "Anos de Experiência" em DM Sans 11px, padding 20px 24px

### Conteúdo textual

- Label: DM Sans 11px, letter-spacing 4px, uppercase, accent
- Título: Cormorant Garamond 700, clamp(28px,3.5vw,52px), letter-spacing -1.5px; `<span>` em accent
- Parágrafos: DM Sans 300, 15px, muted, line-height 1.8
- Citação: Cormorant italic 20px, text; borda esquerda 2px accent; fundo surface; padding 20px 28px; margin-top 32px
- Stats: flex row, gap 48px; número em Cormorant 700 56px accent; label DM Sans 12px muted uppercase

### Animações

Todas as entradas via `<Reveal>` existente (IntersectionObserver + Framer Motion). Counter existente mantido.

---

## 6. Advantages (`Advantages.jsx` + `Advantages.module.css`)

- Grid 2×2, gap 1px (efeito de bordas cruzadas via gap no fundo)
- Container com `background: border` para criar a grade visual
- Cada card: `background: bg`, padding 48px 40px

### Card

- **Número ordinal decorativo:** `01`, `02`, `03`, `04` em Cormorant 700 italic, 56px, `accent/18%`, posição absolute top-right
- Título: Cormorant 500, 22px, text
- Descrição: DM Sans 300, 14px, muted, line-height 1.7
- Linha accent: `width: 0px; height: 2px; background: accent` no bottom do título → hover: `width: 40px`, transition 0.3s
- Hover card: `background: #141400`, `translateY(-6px)`, transition 0.25s

---

## 7. Portfolio (`Portfolio.jsx`)

### Técnica: Horizontal Scroll via Sticky Wrapper

O scroll vertical do usuário é convertido em movimento horizontal do trilho.

```
<section class="stickyWrapper">        // height: 100vh + rail-width
  <div class="stickyInner">            // position: sticky; top: 0; height: 100vh; overflow: hidden
    <div class="horizontalRail">       // display: flex; translateX animado por useScroll/useTransform
      [10 × ProjectCard]
    </div>
  </div>
</section>
```

**Cálculo do translateX:**
```js
const { scrollYProgress } = useScroll({ target: sectionRef })
const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%'])
```

A altura da `stickyWrapper` deve ser `100vh + cardWidth * nCards` para dar scroll suficiente.

### ProjectCard

- Dimensões: `380px × 520px`, sem border-radius, `overflow: hidden`
- **Media (75%):** vídeo ou imagem, `object-fit: cover`, `width: 100%; height: 75%`
- **Footer (25%):** padding 20px 24px; niche tag DM Sans 10px uppercase muted; nome Cormorant italic 20px text
- **3D Transform (hover):**
  ```js
  whileHover={{
    rotateY: 6, rotateX: -3, scale: 1.03,
    transition: { duration: 0.3 }
  }}
  style={{ perspective: 800, transformStyle: 'preserve-3d' }}
  ```
- Cards não-ativos: `opacity: 0.5`, sem blur (blur causa perf issues no horizontal scroll)
- Borda: `1px solid border`; hover → `1px solid accent/30%`

### Header da seção

Antes do sticky wrapper: label + título + sub, centralizados. Reveal normal.

### PlatformLogos

Mantido abaixo do sticky wrapper, com Reveal.

---

## 8. Includes (`Includes.jsx` + `Includes.module.css`)

### Técnica: Sticky Scroll Pinning (2 colunas)

```
<section class="includesSection">    // min-height: 100vh * 7 items
  <div class="includesInner">        // display: grid; grid-template-columns: 1fr 1fr
    <div class="leftPanel">          // position: sticky; top: 0; height: 100vh
      <h2>O que está incluso</h2>
      <div class="bigNumber">01</div>  // troca com blur+scale
      <div class="progressBar" />      // 7 traços verticais, 1 accent
    </div>
    <div class="rightScroll">        // scroll normal, 7 cards empilhados
      [7 × ItemCard]
    </div>
  </div>
</section>
```

### Painel esquerdo (sticky)

- Título: Cormorant 700, clamp(28px, 4vw, 48px), text
- Número gigante: Cormorant 900, 200px, `accent/12%`, `position: absolute`, decorativo, atualiza via IntersectionObserver
- Barra de progresso: 7 linhas `2px × 24px`, gap 6px, em coluna; linha ativa vira accent e `height: 40px`

### Cards do lado direito

- Padding 48px 0, border-bottom `1px solid border`
- Número `01–07`: Cormorant italic, 13px, accent
- Título: DM Sans 500, 18px, text
- Descrição: DM Sans 300, 14px, muted, line-height 1.7
- Entrada: `opacity 0 → 1`, `translateX 40px → 0` via IntersectionObserver (threshold 0.4)

---

## 9. Process (`Process.jsx` + `Process.module.css`)

### Técnica: Horizontal Rail com Scroll-Snap

Container `overflow-x: auto; scroll-snap-type: x mandatory; display: flex`  
Cada card: `scroll-snap-align: start; flex-shrink: 0; width: 320px; height: 400px`

### Cards dos steps

- Fundo: `surface #131313`, border `1px solid border`
- Número decorativo: Cormorant 900, 80px, `accent/12%`, absolute bottom-right
- Título do step: Cormorant 500, 22px, text
- Descrição: DM Sans 300, 14px, muted, line-height 1.7
- Linha de conexão entre cards: `1px dashed rgba(212,255,0,0.2)` — pseudo-elemento ou borda direita
- Hover: `background: #141400; border-color: rgba(212,255,0,0.3); translateY(-6px)`

### Scroll buttons

Botões `←` `→` em Cormorant 32px no canto superior direito da seção. Controlam o scroll programaticamente.

---

## 10. Pricing (`Pricing.jsx` + `Pricing.module.css`)

- Seção com `background: bg2`, padding 120px 48px
- Card central, `max-width: 700px`, centralizado, `background: surface`
- Borda: `1px solid rgba(212,255,0,0.25)` + faixa topo 3px accent
- Padding interno: 64px

### Conteúdo do card

- Label "Pacote Completo": DM Sans 11px, letter-spacing 4px, uppercase, accent
- Título: Cormorant 700, 26px
- Lista: itens com `✓` em accent ao invés de bullets; DM Sans 300, 15px, muted; gap 14px
- Divisor: `1px solid border`, margin 40px 0
- **Preço:**
  ```
  "R$" — DM Sans 700, 20px, muted
  "1.000" — Cormorant 900, 96px, accent, letter-spacing -3px
  ```
  Scroll-triggered spring: `initial={{ scale:0.6, opacity:0 }} whileInView={{ scale:1, opacity:1 }} transition={{ type:'spring', stiffness:180, damping:20 }}`
- Nota pagamento: DM Sans 300, 12px, muted
- CTA: full-width, fundo accent, cor #000, Cormorant italic 18px "Quero começar agora →", padding 18px

---

## 11. Terms (`Terms.jsx` + `Terms.module.css`)

- Grid 2×2, gap 24px, padding 120px 48px
- Cada card: fundo surface, padding 36px, border `1px solid border`
- Ícone substituído por símbolo tipográfico em Cormorant 32px accent: `§`, `◈`, `✦`, `⊕`
- Título: Cormorant 500, 20px, text
- Texto: DM Sans 300, 14px, muted, line-height 1.7
- Hover: `border-left: 2px solid accent`, `paddingLeft: 34px`, transition 0.25s

---

## 12. CTA Final (`CtaFinal.jsx` + `CtaFinal.module.css`)

- Seção `min-height: 100vh`, flex column, justify-content center, align-items center, text-align center
- **Título principal:**
  ```
  "VAMOS"    — Cormorant 900, clamp(80px, 14vw, 180px), text, letter-spacing -4px
  "COMEÇAR?" — Cormorant 900 italic, mesmo tamanho, accent
  ```
  Scroll-triggered: cada palavra entra de baixo com `translateY 60px → 0`, stagger 0.15s
- Orbe pulsante: radial-gradient accent/6%, 600px×600px, animate scale 1→1.3→1, 10s loop
- Contatos: DM Sans 14px muted; links hover → accent
- **Botão WhatsApp:** fundo `#25d366`, cor #000, DM Sans 700, 14px; ícone SVG do WhatsApp inline

---

## 13. Footer (`Footer.jsx` + `Footer.module.css`)

- Padding 32px 48px, border-top `1px solid border`
- Esquerda: `© 2026 Victor Roteles · Web Sites & Marketing Digital` — DM Sans 12px, muted
- Direita: `Proposta válida por 15 dias` — Cormorant italic, 14px, muted

---

## 14. Componentes Utilitários

### `Reveal.jsx` (existente — manter)
IntersectionObserver + `motion.div` com `opacity 0→1`, `translateY 24px→0`. Recebe `delay` como prop.

### `useParallax` (novo hook)
```js
// src/hooks/useParallax.js
import { useScroll, useTransform } from 'framer-motion'
export function useParallax(ref, outputRange) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return useTransform(scrollYProgress, [0, 1], outputRange)
}
```

### `useActiveItem` (novo hook para Includes)
```js
// src/hooks/useActiveItem.js
// IntersectionObserver que retorna o índice do item visível atual
// Usado para atualizar o número gigante e a barra de progresso no painel esquerdo
```

---

## 15. Responsividade

| Breakpoint | Ajustes |
|---|---|
| `max-width: 1024px` | Portfolio: cards reduzem para 300px |
| `max-width: 900px` | About: grid → 1 coluna; Includes: grid → 1 coluna (painel esquerdo some, só scroll normal) |
| `max-width: 768px` | Hero: foto some, só gradiente; títulos: clamp reduz; padding 24px |
| `max-width: 480px` | Portfolio horizontal scroll vira swipe nativo; Process: scroll-snap funciona por toque |

---

## 16. Ordem de Implementação

1. `index.css` — tokens + fontes + grain
2. `Nav` — scroll-aware
3. `Hero` — parallax foto
4. `Ticker`
5. `About`
6. `Advantages`
7. `Portfolio` — horizontal sticky scroll + 3D cards
8. `Includes` — sticky pinning
9. `Process` — horizontal snap
10. `Pricing`
11. `Terms`
12. `CtaFinal`
13. `Footer`
14. Hooks utilitários (`useParallax`, `useActiveItem`)
15. Responsividade e polish final
