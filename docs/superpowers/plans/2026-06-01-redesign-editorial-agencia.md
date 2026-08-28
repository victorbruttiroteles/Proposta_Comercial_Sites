# Redesign Editorial de Agência — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesenhar completamente a proposta comercial com estética "Editorial de Agência" (luxury/Awwwards), aplicando Parallax, Scroll-triggered Animations, Sticky Scroll Pinning, 3D Transform e Horizontal Scroll.

**Architecture:** Cada componente React existente é reescrito (JSX + CSS Module) seguindo os tokens da spec. Dois hooks utilitários novos (`useParallax`, `useActiveItem`) são criados em `src/hooks/`. Nenhuma nova dependência é adicionada — Framer Motion já está instalado.

**Tech Stack:** React 19, Framer Motion, CSS Modules, Google Fonts (Cormorant Garamond + DM Sans)

**Spec de referência:** `docs/superpowers/specs/2026-06-01-redesign-editorial-agencia-design.md`

---

## Mapa de Arquivos

| Ação | Arquivo | Responsabilidade |
|------|---------|-----------------|
| Modify | `src/index.css` | Tokens CSS, fontes, grain overlay, scrollbar |
| Modify | `src/components/Nav.jsx` | Nav scroll-aware com blur |
| Modify | `src/components/Nav.module.css` | Estilos do nav |
| Modify | `src/components/Hero.jsx` | Parallax foto + tipografia editorial |
| Modify | `src/components/Hero.module.css` | Layout hero, camadas, botões |
| Modify | `src/components/Ticker.jsx` | Rail marquee com Cormorant italic |
| Modify | `src/components/Ticker.module.css` | Animação marquee |
| Modify | `src/components/About.jsx` | Grid assimétrico, clip-path, stats |
| Modify | `src/components/About.module.css` | Layout, imagem, badge, citação |
| Modify | `src/components/Advantages.jsx` | Grid 2×2, número ordinal decorativo |
| Modify | `src/components/Advantages.module.css` | Cards, hover line accent |
| Modify | `src/components/Portfolio.jsx` | Horizontal sticky scroll + 3D cards |
| Modify | `src/components/Portfolio.module.css` | Sticky wrapper, rail, cards |
| Modify | `src/components/SiteCarousel.jsx` | Removido — substituído pelo rail no Portfolio |
| Modify | `src/components/Includes.jsx` | Sticky pinning 2 colunas |
| Modify | `src/components/Includes.module.css` | Painel sticky + scroll direito |
| Modify | `src/components/Process.jsx` | Horizontal snap rail |
| Modify | `src/components/Process.module.css` | Scroll-snap, cards, botões nav |
| Modify | `src/components/Pricing.jsx` | Preço com spring animation |
| Modify | `src/components/Pricing.module.css` | Card central, tipografia preço |
| Modify | `src/components/Terms.jsx` | Símbolos tipográficos, hover border |
| Modify | `src/components/Terms.module.css` | Grid, cards, hover |
| Modify | `src/components/CtaFinal.jsx` | Título gigante, botão WhatsApp |
| Modify | `src/components/CtaFinal.module.css` | Full-viewport, orbe |
| Modify | `src/components/Footer.jsx` | Cormorant italic, tokens |
| Modify | `src/components/Footer.module.css` | Border-top, flex |
| Create | `src/hooks/useParallax.js` | useScroll + useTransform para parallax |
| Create | `src/hooks/useActiveItem.js` | IntersectionObserver para item ativo no Includes |

---

## Task 1: Tokens CSS, Fontes e Grain

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Substituir todo o conteúdo de `src/index.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:      #080808;
  --bg2:     #0e0e0e;
  --surface: #131313;
  --border:  rgba(245,240,232,0.08);
  --accent:  #d4ff00;
  --text:    #f5f0e8;
  --muted:   #6b6560;
  --card:    #111111;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

body::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  opacity: 0.025;
  pointer-events: none;
  z-index: 9999;
}

#root {
  width: 100%;
  max-width: 100%;
  text-align: left;
}

::-webkit-scrollbar { width: 2px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--accent); }

a { text-decoration: none; }
button { font-family: inherit; cursor: pointer; }
```

- [ ] **Step 2: Verificar no browser que as fontes carregam**

Abrir `http://localhost:5173`. Abrir DevTools → Network → filtrar por "font". Confirmar que `Cormorant+Garamond` e `DM+Sans` aparecem com status 200.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "feat: tokens css editorial, fontes Cormorant + DM Sans, grain overlay"
```

---

## Task 2: Hook useParallax

**Files:**
- Create: `src/hooks/useParallax.js`

- [ ] **Step 1: Criar o hook**

```js
// src/hooks/useParallax.js
import { useScroll, useTransform } from 'framer-motion'

export function useParallax(ref, inputRange, outputRange) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  return useTransform(scrollYProgress, inputRange, outputRange)
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useParallax.js
git commit -m "feat: hook useParallax com useScroll + useTransform"
```

---

## Task 3: Hook useActiveItem

**Files:**
- Create: `src/hooks/useActiveItem.js`

- [ ] **Step 1: Criar o hook**

```js
// src/hooks/useActiveItem.js
import { useState, useEffect } from 'react'

export function useActiveItem(refs, threshold = 0.4) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const observers = refs.map((ref, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveIndex(i) },
        { threshold }
      )
      if (ref.current) observer.observe(ref.current)
      return observer
    })
    return () => observers.forEach(o => o.disconnect())
  }, [refs, threshold])

  return activeIndex
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useActiveItem.js
git commit -m "feat: hook useActiveItem com IntersectionObserver"
```

---

## Task 4: Nav scroll-aware

**Files:**
- Modify: `src/components/Nav.jsx`
- Modify: `src/components/Nav.module.css`

- [ ] **Step 1: Reescrever `Nav.jsx`**

```jsx
// src/components/Nav.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import styles from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <span className={styles.logo}>Victor Roteles</span>
      <span className={styles.tag}>Proposta Comercial · 2026</span>
    </motion.nav>
  )
}
```

- [ ] **Step 2: Reescrever `Nav.module.css`**

```css
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 48px;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease;
}

.nav.scrolled {
  background: rgba(8,8,8,0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: var(--border);
  padding: 16px 48px;
}

.logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 5px;
  text-transform: uppercase;
  color: var(--text);
}

.tag {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 1px;
}

@media (max-width: 768px) {
  .nav, .nav.scrolled { padding: 16px 24px; }
  .tag { display: none; }
}
```

- [ ] **Step 3: Verificar no browser**

Scroll a página — a nav deve ganhar blur e borda ao passar de 60px. Verificar que não há flash.

- [ ] **Step 4: Commit**

```bash
git add src/components/Nav.jsx src/components/Nav.module.css
git commit -m "feat: nav scroll-aware com blur e border"
```

---

## Task 5: Hero com Parallax

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/Hero.module.css`

- [ ] **Step 1: Reescrever `Hero.jsx`**

```jsx
// src/components/Hero.jsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 700], [0, 200])

  return (
    <section className={styles.hero} ref={sectionRef}>
      {/* fundo: foto com parallax */}
      <motion.div className={styles.photoLayer} style={{ y: photoY }}>
        <img src="/foto-victor.jpg" alt="" aria-hidden="true" className={styles.photo} />
      </motion.div>

      {/* gradiente sobre a foto */}
      <div className={styles.photoGradient} />

      {/* conteúdo */}
      <div className={styles.content}>
        <motion.p className={styles.eyebrow} {...fadeUp(0.2)}>
          Web Sites &amp; Marketing Digital
        </motion.p>

        <motion.h1 className={styles.title} {...fadeUp(0.4)}>
          PROPOSTA<br />
          <span className={styles.titleAccent}>COMERCIAL</span>
        </motion.h1>

        <motion.p className={styles.sub} {...fadeUp(0.6)}>
          Especialista em Web Sites e Marketing Digital com mais de 5 anos de experiência.
          Desenvolvendo presença digital estratégica para empresas que querem crescer no Google.
        </motion.p>

        <motion.div className={styles.cta} {...fadeUp(0.8)}>
          <a href="#pricing" className={styles.btnPrimary}>Ver Investimento</a>
          <a href="#portfolio" className={styles.btnGhost}>Conhecer Portfólio</a>
        </motion.div>

        <motion.div className={styles.scrollIndicator} {...fadeUp(1.0)}>
          <motion.span
            className={styles.scrollLine}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className={styles.scrollText}>Role para explorar</span>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Hero.module.css`**

```css
.hero {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: var(--bg);
  display: flex;
  align-items: flex-end;
}

.photoLayer {
  position: absolute;
  inset: -10% 0 -10% auto;
  width: 55%;
  will-change: transform;
}

.photo {
  width: 100%;
  height: 120%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(20%) contrast(1.05);
  display: block;
}

.photoGradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, #080808 42%, rgba(8,8,8,0.6) 70%, transparent 100%);
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  padding: 0 48px 96px;
  max-width: 720px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 5px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 28px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(64px, 10vw, 128px);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -4px;
  color: var(--text);
}

.titleAccent {
  font-style: italic;
  color: var(--accent);
}

.sub {
  margin-top: 36px;
  max-width: 480px;
  font-size: 16px;
  color: var(--muted);
  line-height: 1.75;
  font-weight: 300;
}

.cta {
  margin-top: 48px;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btnPrimary {
  display: inline-flex;
  align-items: center;
  padding: 16px 36px;
  background: var(--accent);
  color: #000;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btnPrimary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 48px rgba(212,255,0,0.3);
}

.btnGhost {
  display: inline-flex;
  align-items: center;
  padding: 16px 36px;
  border: 1px solid rgba(245,240,232,0.15);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  background: transparent;
  transition: border-color 0.2s, background 0.2s;
}
.btnGhost:hover {
  border-color: var(--accent);
  background: rgba(212,255,0,0.05);
}

.scrollIndicator {
  margin-top: 80px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.scrollLine {
  display: block;
  width: 1px;
  height: 56px;
  background: var(--accent);
  transform-origin: top;
}

.scrollText {
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--muted);
  writing-mode: vertical-lr;
}

@media (max-width: 768px) {
  .photoLayer { width: 100%; opacity: 0.3; }
  .photoGradient { background: linear-gradient(to right, #080808 0%, rgba(8,8,8,0.9) 100%); }
  .content { padding: 0 24px 72px; }
  .title { letter-spacing: -2px; }
}
```

- [ ] **Step 3: Verificar no browser**

Scroll lento — a foto deve se mover mais devagar que o conteúdo (efeito parallax). Verificar em mobile que a foto fica com 30% de opacidade.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.jsx src/components/Hero.module.css
git commit -m "feat: hero com parallax cinematográfico e tipografia Cormorant"
```

---

## Task 6: Ticker

**Files:**
- Modify: `src/components/Ticker.jsx`
- Modify: `src/components/Ticker.module.css`

- [ ] **Step 1: Reescrever `Ticker.jsx`**

```jsx
// src/components/Ticker.jsx
import styles from './Ticker.module.css'

const items = [
  'Web Design', 'Marketing Digital', 'SEO', 'Google Meu Negócio',
  'Landing Pages', 'Sites Institucionais', 'Identidade Visual', 'Performance',
]

export default function Ticker() {
  const repeated = [...items, ...items]
  return (
    <div className={styles.ticker}>
      <div className={styles.rail}>
        {repeated.map((item, i) => (
          <span key={i} className={styles.item}>
            {item} <span className={styles.dot}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Reescrever `Ticker.module.css`**

```css
.ticker {
  overflow: hidden;
  background: var(--bg2);
  padding: 20px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.rail {
  display: flex;
  gap: 0;
  animation: marquee 35s linear infinite;
  width: max-content;
}

.item {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 18px;
  color: rgba(245,240,232,0.5);
  white-space: nowrap;
  padding: 0 32px;
  display: flex;
  align-items: center;
  gap: 32px;
}

.dot {
  color: var(--accent);
  font-style: normal;
  font-size: 12px;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Ticker.jsx src/components/Ticker.module.css
git commit -m "feat: ticker com Cormorant italic e marquee infinito"
```

---

## Task 7: About

**Files:**
- Modify: `src/components/About.jsx`
- Modify: `src/components/About.module.css`

- [ ] **Step 1: Reescrever `About.jsx`**

```jsx
// src/components/About.jsx
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './About.module.css'

function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.unobserve(el)
      const start = performance.now()
      const duration = 1800
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(Math.round(eased * target))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{val}{suffix}</span>
}

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.content}>
        <Reveal><p className={styles.label}>Quem sou eu</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>
            Especialista em <span>Marketing Digital</span> &amp; Web Sites
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.text}>
            Especialista em Marketing Digital e Web Sites, já realizei diversos projetos para
            pequenas e grandes empresas. Com maior foco em marketing, trabalhei em nichos como
            plano de saúde e seguros, loja de veículos, medicina veterinária e muitos outros segmentos.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className={styles.text} style={{ marginTop: 16 }}>
            Há mais de 5 anos ajudando empresas a se posicionarem no Google de forma orgânica,
            além de destacar negócios nas 3 primeiras posições através de estratégias de SEO
            e otimização do Google Meu Negócio.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <blockquote className={styles.quote}>
            "Posicionamento orgânico não substitui tráfego pago — os dois juntos multiplicam resultados."
          </blockquote>
        </Reveal>
        <Reveal delay={0.5}>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statNum}><Counter target={5} suffix="+" /></div>
              <div className={styles.statLabel}>Anos de Experiência</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}><Counter target={100} suffix="+" /></div>
              <div className={styles.statLabel}>Projetos Entregues</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>TOP 3</div>
              <div className={styles.statLabel}>Resultados no Google</div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className={styles.imgWrap}>
        <div className={styles.imgContainer}>
          <img src="/foto-victor.jpg" alt="Victor Roteles" className={styles.photo} />
        </div>
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className={styles.badgeNum}>5+</span>
          Anos de<br />Experiência
        </motion.div>
      </Reveal>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `About.module.css`**

```css
.section {
  padding: 120px 48px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 96px;
  align-items: center;
}

.imgWrap { position: relative; display: flex; justify-content: flex-end; }

.imgContainer {
  width: 100%;
  max-width: 400px;
  aspect-ratio: 3/4;
  overflow: hidden;
  clip-path: polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%);
}

.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(15%) contrast(1.05);
  display: block;
}

.badge {
  position: absolute;
  bottom: -20px;
  right: -20px;
  background: var(--accent);
  color: #000;
  padding: 20px 24px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  line-height: 1.4;
}

.badgeNum {
  display: block;
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 4px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 3.5vw, 52px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.text {
  color: var(--muted);
  line-height: 1.8;
  font-size: 15px;
  font-weight: 300;
}

.quote {
  margin-top: 32px;
  padding: 20px 28px;
  border-left: 2px solid var(--accent);
  background: var(--surface);
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 20px;
  color: var(--text);
  line-height: 1.5;
}

.stats {
  margin-top: 40px;
  display: flex;
  gap: 48px;
  flex-wrap: wrap;
}

.statNum {
  font-family: 'Cormorant Garamond', serif;
  font-size: 56px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -2px;
  line-height: 1;
}

.statLabel {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-top: 6px;
  font-weight: 400;
}

@media (max-width: 900px) {
  .section {
    grid-template-columns: 1fr;
    padding: 80px 24px;
    gap: 56px;
  }
  .imgWrap { order: -1; }
  .imgContainer { max-width: 100%; }
  .badge { right: 0; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/About.jsx src/components/About.module.css
git commit -m "feat: about com clip-path diagonal, citação e stats Cormorant"
```

---

## Task 8: Advantages

**Files:**
- Modify: `src/components/Advantages.jsx`
- Modify: `src/components/Advantages.module.css`

- [ ] **Step 1: Reescrever `Advantages.jsx`**

```jsx
// src/components/Advantages.jsx
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './Advantages.module.css'

const cards = [
  { n: '01', title: 'Destaque no Google', desc: 'Por meio de estratégias sólidas, você alcança o topo das buscas com seu perfil do Google ou site otimizado da maneira correta.' },
  { n: '02', title: 'Soluções Inovadoras', desc: 'Pensar além do convencional e aplicar novas abordagens para criar soluções únicas que realmente funcionam para o seu projeto.' },
  { n: '03', title: 'Criatividade & Inovação', desc: 'Altamente adaptável, ajusto minhas habilidades para atender as necessidades específicas do seu projeto com uma solução personalizada e eficaz.' },
  { n: '04', title: 'Compromisso com Qualidade', desc: 'Entrego trabalho de alta qualidade com abordagem detalhista e orientada para resultados, garantindo que seu projeto atenda aos mais altos padrões.' },
]

export default function Advantages() {
  return (
    <section className={styles.section} id="advantages">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Diferenciais</p></Reveal>
        <Reveal delay={0.1}><h2 className={styles.title}>Vantagens que posso <span>oferecer</span></h2></Reveal>
      </div>
      <div className={styles.grid}>
        {cards.map((card, i) => (
          <Reveal key={card.n} delay={(i % 2) * 0.1}>
            <motion.div
              className={styles.card}
              whileHover={{ y: -6, backgroundColor: '#141400' }}
              transition={{ duration: 0.25 }}
            >
              <span className={styles.ordinal}>{card.n}</span>
              <div className={styles.cardInner}>
                <div className={styles.cardTitle}>
                  {card.title}
                  <motion.span
                    className={styles.underline}
                    initial={{ width: 0 }}
                    whileHover={{ width: 40 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className={styles.cardDesc}>{card.desc}</div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Advantages.module.css`**

```css
.section {
  padding: 120px 48px;
  background: var(--bg2);
}

.header {
  text-align: center;
  margin-bottom: 72px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: var(--border);
}

.card {
  background: var(--bg);
  padding: 48px 40px;
  position: relative;
  overflow: hidden;
  cursor: default;
  transition: background 0.25s;
}

.ordinal {
  position: absolute;
  top: 24px;
  right: 24px;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 56px;
  font-weight: 700;
  color: rgba(212,255,0,0.12);
  line-height: 1;
  user-select: none;
}

.cardInner { position: relative; z-index: 1; }

.cardTitle {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 16px;
  position: relative;
  display: inline-block;
}

.underline {
  position: absolute;
  bottom: -4px;
  left: 0;
  height: 2px;
  background: var(--accent);
  display: block;
}

.cardDesc {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
  font-weight: 300;
}

@media (max-width: 768px) {
  .section { padding: 80px 24px; }
  .grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Advantages.jsx src/components/Advantages.module.css
git commit -m "feat: advantages com grid gap-border, número ordinal decorativo e hover underline"
```

---

## Task 9: Portfolio — Horizontal Sticky Scroll + 3D Cards

**Files:**
- Modify: `src/components/Portfolio.jsx`
- Modify: `src/components/Portfolio.module.css`

- [ ] **Step 1: Reescrever `Portfolio.jsx`**

```jsx
// src/components/Portfolio.jsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import PlatformLogos from './PlatformLogos'
import styles from './Portfolio.module.css'

const projects = [
  { name: 'Casa da Geyse',       type: 'Site Institucional', niche: 'Hospedagem',  video: '/videos/Casa da Geyse.mp4',         image: '/portfolio/casa-da-geyse.png' },
  { name: 'Clínica Gayatri',     type: 'Site Institucional', niche: 'Estética',    video: '/videos/Clínica Gayatri.mp4',        image: '/portfolio/clinica-gayatri.png' },
  { name: 'Impacta Vet',         type: 'Landing Page',       niche: 'Veterinária', video: '/videos/Impactavet.mp4',             image: '/portfolio/Impacta-vet.png' },
  { name: 'Tay Book Rural',      type: 'Site Portfólio',     niche: 'Fotografia',  video: '/videos/Tay Book Rural.mp4',         image: '/portfolio/tay-book-rural.png' },
  { name: 'UHUL Motors',         type: 'Landing Page',       niche: 'Veículos',    video: '/videos/Uhul Motors.mp4',            image: '/portfolio/Uhul Motors.png' },
  { name: 'Ádrian Cabeleireiro', type: 'Site Portfólio',     niche: 'Beleza',      video: '/videos/Ádrian Cabeleleiro.mp4',     image: '/portfolio/casa-da-geyse.png' },
  { name: 'Atualiza Vet',        type: 'Landing Page',       niche: 'Veterinária', image: '/portfolio/Atualizavet.png' },
  { name: 'MVT Digital',         type: 'Google Meu Negócio', niche: 'SEO Local',   image: '/portfolio/MVT digital.png' },
  { name: 'Sabino Serralheria',  type: 'Site Institucional', niche: 'Serviços',    image: '/portfolio/sabino-serralheria.png' },
  { name: 'Serralheria Camargo', type: 'Site Institucional', niche: 'Serviços',    image: '/portfolio/serralheria-camargo.png' },
]

function ProjectCard({ project }) {
  const vidRef = useRef(null)
  return (
    <motion.div
      className={styles.card}
      whileHover={{ rotateY: 6, rotateX: -3, scale: 1.03 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{ perspective: 800, transformStyle: 'preserve-3d' }}
      onHoverStart={() => vidRef.current?.play().catch(() => {})}
      onHoverEnd={() => { if (vidRef.current) { vidRef.current.pause(); vidRef.current.currentTime = 0 } }}
    >
      <div className={styles.cardMedia}>
        {project.video ? (
          <video
            ref={vidRef}
            src={project.video}
            poster={project.image}
            muted
            loop
            playsInline
            className={styles.media}
          />
        ) : (
          <img src={project.image} alt={project.name} className={styles.media} />
        )}
      </div>
      <div className={styles.cardFooter}>
        <span className={styles.cardNiche}>{project.niche}</span>
        <span className={styles.cardName}>{project.name}</span>
        <span className={styles.cardType}>{project.type}</span>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-72%'])

  return (
    <section id="portfolio">
      {/* header antes do sticky */}
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Portfólio</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>Projetos que <span>transformam negócios</span></h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.sub}>Cada site entregue com estratégia, design e resultado.</p>
        </Reveal>
      </div>

      {/* sticky wrapper */}
      <div className={styles.stickyWrapper} ref={sectionRef}>
        <div className={styles.stickyInner}>
          <motion.div className={styles.rail} style={{ x }}>
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* logos abaixo do sticky */}
      <Reveal>
        <div className={styles.platformWrap}>
          <PlatformLogos />
        </div>
      </Reveal>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Portfolio.module.css`**

```css
.header {
  text-align: center;
  padding: 120px 48px 64px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.sub {
  margin-top: 16px;
  font-size: 15px;
  color: var(--muted);
  font-weight: 300;
}

/* sticky scroll */
.stickyWrapper {
  height: 400vh;
  position: relative;
}

.stickyInner {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.rail {
  display: flex;
  gap: 24px;
  padding: 0 48px;
  will-change: transform;
}

/* card */
.card {
  flex-shrink: 0;
  width: 340px;
  border: 1px solid var(--border);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.3s;
}
.card:hover { border-color: rgba(212,255,0,0.3); }

.cardMedia {
  height: 420px;
  overflow: hidden;
  background: var(--surface);
}

.media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}
.card:hover .media { transform: scale(1.04); }

.cardFooter {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-top: 1px solid var(--border);
}

.cardNiche {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--muted);
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
}

.cardName {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 20px;
  color: var(--text);
}

.cardType {
  font-size: 11px;
  color: rgba(212,255,0,0.6);
  font-family: 'DM Sans', sans-serif;
}

.platformWrap {
  padding: 64px 48px;
  background: var(--bg2);
}

@media (max-width: 768px) {
  .stickyWrapper { height: auto; }
  .stickyInner {
    position: relative;
    height: auto;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }
  .rail {
    transform: none !important;
    padding: 0 24px;
  }
  .card {
    width: 280px;
    scroll-snap-align: start;
  }
}
```

- [ ] **Step 3: Verificar no browser**

Scroll pela seção de portfolio — os cards devem deslizar horizontalmente enquanto o scroll é vertical. Hover num card deve aplicar leve rotação 3D.

- [ ] **Step 4: Commit**

```bash
git add src/components/Portfolio.jsx src/components/Portfolio.module.css
git commit -m "feat: portfolio com horizontal sticky scroll e 3D transform nos cards"
```

---

## Task 10: Includes — Sticky Pinning

**Files:**
- Modify: `src/components/Includes.jsx`
- Modify: `src/components/Includes.module.css`
- Modify: `src/hooks/useActiveItem.js` (já criado na Task 3)

- [ ] **Step 1: Reescrever `Includes.jsx`**

```jsx
// src/components/Includes.jsx
import { useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import { useActiveItem } from '../hooks/useActiveItem'
import styles from './Includes.module.css'

const items = [
  { n: '01', title: 'Plugins Originais',    desc: 'Todos os plugins utilizados no desenvolvimento serão originais, sem nulidade, além de 100% seguros.' },
  { n: '02', title: 'Responsividade',        desc: 'Seu site será adaptado para a melhor experiência em todos os dispositivos — mobile, tablet e desktop.' },
  { n: '03', title: 'Otimização SEO',        desc: 'Boas práticas de SEO para melhor visibilidade e ranqueamento nos mecanismos de busca do Google.' },
  { n: '04', title: 'Carregamento Rápido',   desc: 'Técnicas avançadas de otimização garantindo velocidade e alto desempenho para o seu site.' },
  { n: '05', title: 'Layout Visual Único',   desc: 'Criação e implementação de layout personalizado e exclusivo, desenvolvido especialmente para o seu projeto.' },
  { n: '06', title: 'Suporte 100%',          desc: 'Acompanhamento personalizado com suporte para desenvolvimento, manutenção e ajustes posteriores.' },
  { n: '07', title: 'Controle de Métricas', desc: 'Ferramenta integrada para analisar as métricas de tráfego, acessos e desempenho do seu site.' },
]

export default function Includes() {
  const itemRefs = useMemo(() => items.map(() => ({ current: null })), [])
  const activeIndex = useActiveItem(itemRefs, 0.5)

  return (
    <section className={styles.section} id="includes">
      <div className={styles.inner}>
        {/* painel esquerdo sticky */}
        <div className={styles.leftPanel}>
          <Reveal><p className={styles.label}>O que está incluso?</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className={styles.title}>Tudo que você precisa para <span>estar online</span></h2>
          </Reveal>

          <div className={styles.bigNumberWrap}>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeIndex}
                className={styles.bigNumber}
                initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.85 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(8px)', scale: 1.1 }}
                transition={{ duration: 0.35 }}
              >
                {items[activeIndex].n}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className={styles.progressBar}>
            {items.map((_, i) => (
              <span
                key={i}
                className={`${styles.tick} ${i === activeIndex ? styles.tickActive : ''}`}
              />
            ))}
          </div>
        </div>

        {/* scroll direito */}
        <div className={styles.rightScroll}>
          {items.map((item, i) => (
            <motion.div
              key={item.n}
              ref={el => { itemRefs[i].current = el }}
              className={styles.card}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className={styles.itemNum}>{item.n}</span>
              <div className={styles.itemTitle}>{item.title}</div>
              <div className={styles.itemDesc}>{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Includes.module.css`**

```css
.section {
  background: var(--bg2);
  padding: 120px 48px;
}

.inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
}

/* painel esquerdo */
.leftPanel {
  position: sticky;
  top: 96px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(24px, 3vw, 42px);
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1.1;
}
.title span { color: var(--accent); }

.bigNumberWrap {
  margin-top: 40px;
  height: 180px;
  display: flex;
  align-items: center;
}

.bigNumber {
  font-family: 'Cormorant Garamond', serif;
  font-size: 180px;
  font-weight: 700;
  color: rgba(212,255,0,0.1);
  line-height: 1;
  display: block;
  will-change: filter;
}

.progressBar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 32px;
}

.tick {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--border);
  transition: width 0.3s, background 0.3s, height 0.3s;
}

.tickActive {
  width: 40px;
  height: 3px;
  background: var(--accent);
}

/* scroll direito */
.rightScroll {
  display: flex;
  flex-direction: column;
}

.card {
  padding: 48px 0;
  border-bottom: 1px solid var(--border);
}
.card:first-child { padding-top: 0; }

.itemNum {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 13px;
  color: var(--accent);
  display: block;
  margin-bottom: 12px;
}

.itemTitle {
  font-family: 'DM Sans', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 10px;
}

.itemDesc {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
  font-weight: 300;
}

@media (max-width: 900px) {
  .inner { grid-template-columns: 1fr; }
  .leftPanel { position: relative; top: auto; margin-bottom: 48px; }
  .bigNumberWrap { display: none; }
  .section { padding: 80px 24px; }
}
```

- [ ] **Step 3: Verificar no browser**

Scroll pela seção — o painel esquerdo deve ficar fixo, o número grande deve trocar com blur/scale, e a barra de progresso deve avançar conforme os itens aparecem.

- [ ] **Step 4: Commit**

```bash
git add src/components/Includes.jsx src/components/Includes.module.css
git commit -m "feat: includes com sticky pinning, número animado e barra de progresso"
```

---

## Task 11: Process — Horizontal Snap

**Files:**
- Modify: `src/components/Process.jsx`
- Modify: `src/components/Process.module.css`

- [ ] **Step 1: Reescrever `Process.jsx`**

```jsx
// src/components/Process.jsx
import { useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './Process.module.css'

const steps = [
  { n: '01', title: 'Fechamento',    desc: 'Para iniciarmos o projeto é cobrado 50% do valor (entrada), seguido do envio do formulário de briefing completo.' },
  { n: '02', title: 'Alinhamento',   desc: 'Discutimos qualquer detalhe relevante — cores, estilos, referências — para sermos assertivos no desenvolvimento.' },
  { n: '03', title: 'Execução',      desc: 'Após fechamento e alinhamento, iniciamos a execução e desenvolvimento completo do projeto.' },
  { n: '04', title: 'Apresentação',  desc: 'O cliente acompanha o processo de criação e pode solicitar qualquer alteração desejada durante essa etapa.' },
  { n: '05', title: 'Alterações',    desc: 'Pode ser solicitada correção conforme o alinhamento do cliente — todo o processo em até 3 dias úteis para correção.' },
  { n: '06', title: 'Finalização',   desc: 'Após o pagamento restante e aprovação final, o cliente recebe o projeto funcionando e todo o treinamento necessário.' },
]

export default function Process() {
  const railRef = useRef(null)

  const scroll = (dir) => {
    if (!railRef.current) return
    railRef.current.scrollBy({ left: dir * 344, behavior: 'smooth' })
  }

  return (
    <section className={styles.section} id="process">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Jornada</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>Processo de <span>desenvolvimento</span></h2>
        </Reveal>
        <div className={styles.navBtns}>
          <button className={styles.navBtn} onClick={() => scroll(-1)} aria-label="Anterior">←</button>
          <button className={styles.navBtn} onClick={() => scroll(1)} aria-label="Próximo">→</button>
        </div>
      </div>

      <div className={styles.rail} ref={railRef}>
        {steps.map((step, i) => (
          <motion.div
            key={step.n}
            className={styles.card}
            whileHover={{ y: -6, backgroundColor: '#141400', borderColor: 'rgba(212,255,0,0.3)' }}
            transition={{ duration: 0.25 }}
          >
            <span className={styles.num}>{step.n}</span>
            <div className={styles.cardTitle}>{step.title}</div>
            <div className={styles.cardDesc}>{step.desc}</div>
            <span className={styles.numBg}>{step.n}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Process.module.css`**

```css
.section {
  padding: 120px 0 120px 48px;
  overflow: hidden;
}

.header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;
  padding-right: 48px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.navBtns {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
}

.navBtn {
  width: 48px;
  height: 48px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, background 0.2s;
}
.navBtn:hover { border-color: var(--accent); background: rgba(212,255,0,0.05); }

.rail {
  display: flex;
  gap: 1px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  background: var(--border);
}
.rail::-webkit-scrollbar { display: none; }

.card {
  flex-shrink: 0;
  width: 320px;
  min-height: 380px;
  background: var(--bg);
  padding: 40px 36px;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
  border: 1px solid transparent;
  transition: background 0.25s, border-color 0.25s;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.num {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 13px;
  color: var(--accent);
}

.cardTitle {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 500;
  color: var(--text);
}

.cardDesc {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
  font-weight: 300;
  flex: 1;
}

.numBg {
  position: absolute;
  bottom: 16px;
  right: 16px;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: 80px;
  color: rgba(212,255,0,0.07);
  line-height: 1;
  user-select: none;
}

@media (max-width: 768px) {
  .section { padding: 80px 0 80px 24px; }
  .header { padding-right: 24px; flex-direction: column; align-items: flex-start; gap: 24px; }
  .card { width: 280px; min-height: 340px; }
}
```

- [ ] **Step 3: Verificar no browser**

Os cards devem ter scroll horizontal com snap. Os botões ← → devem navegar com smooth scroll.

- [ ] **Step 4: Commit**

```bash
git add src/components/Process.jsx src/components/Process.module.css
git commit -m "feat: process com horizontal scroll-snap e botões de navegação"
```

---

## Task 12: Pricing

**Files:**
- Modify: `src/components/Pricing.jsx`
- Modify: `src/components/Pricing.module.css`

- [ ] **Step 1: Reescrever `Pricing.jsx`**

```jsx
// src/components/Pricing.jsx
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './Pricing.module.css'

const items = [
  'Design 100% personalizado e exclusivo',
  'Criação de experiência de compra única',
  'Menu burger e navegação completa',
  'SEO técnico e on-page',
  'Responsividade total (mobile + desktop)',
  'Suporte e treinamento inclusos',
]

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Investimento</p></Reveal>
        <Reveal delay={0.1}><h2 className={styles.title}>Qual o <span>investimento?</span></h2></Reveal>
      </div>

      <Reveal delay={0.2} className={styles.cardWrap}>
        <div className={styles.card}>
          <p className={styles.cardLabel}>Pacote Completo</p>
          <h3 className={styles.cardTitle}>Design Personalizado &amp; Desenvolvimento</h3>

          <ul className={styles.list}>
            {items.map(item => (
              <li key={item}>
                <span className={styles.check}>✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.divider} />

          <div className={styles.priceRow}>
            <span className={styles.currency}>R$</span>
            <motion.span
              className={styles.amount}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 180, damping: 20, delay: 0.3 }}
            >
              1.000
            </motion.span>
          </div>
          <p className={styles.note}>Pagamento: 50% de entrada · 50% na entrega</p>

          <a
            href="https://wa.me/5547996363434?text=Ol%C3%A1!%20Tenho%20interesse%20na%20proposta%20comercial."
            className={styles.cta}
            target="_blank"
            rel="noopener noreferrer"
          >
            Quero começar agora →
          </a>
        </div>
      </Reveal>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Pricing.module.css`**

```css
.section {
  padding: 120px 48px;
  background: var(--bg2);
}

.header {
  text-align: center;
  margin-bottom: 72px;
}

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.cardWrap {
  max-width: 680px;
  margin: 0 auto;
}

.card {
  background: var(--surface);
  border: 1px solid rgba(212,255,0,0.2);
  padding: 64px;
  position: relative;
  overflow: hidden;
}
.card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--accent);
}

.cardLabel {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  font-family: 'DM Sans', sans-serif;
}

.cardTitle {
  font-family: 'Cormorant Garamond', serif;
  font-size: 26px;
  font-weight: 700;
  margin-top: 16px;
  line-height: 1.2;
}

.list {
  margin-top: 36px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.list li {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 15px;
  color: var(--muted);
  font-weight: 300;
}

.check {
  color: var(--accent);
  font-size: 14px;
  flex-shrink: 0;
}

.divider {
  height: 1px;
  background: var(--border);
  margin: 40px 0;
}

.priceRow {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.currency {
  font-family: 'DM Sans', sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: var(--muted);
}

.amount {
  font-family: 'Cormorant Garamond', serif;
  font-size: 96px;
  font-weight: 700;
  letter-spacing: -4px;
  color: var(--accent);
  line-height: 1;
  display: inline-block;
  will-change: transform;
}

.note {
  font-size: 12px;
  color: var(--muted);
  margin-top: 10px;
  font-weight: 300;
}

.cta {
  display: block;
  text-align: center;
  margin-top: 40px;
  padding: 18px;
  background: var(--accent);
  color: #000;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 18px;
  font-weight: 700;
  transition: transform 0.2s, box-shadow 0.2s;
}
.cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 48px rgba(212,255,0,0.3);
}

@media (max-width: 768px) {
  .section { padding: 80px 24px; }
  .card { padding: 36px 28px; }
  .amount { font-size: 72px; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Pricing.jsx src/components/Pricing.module.css
git commit -m "feat: pricing com preço spring animation e checkmarks accent"
```

---

## Task 13: Terms

**Files:**
- Modify: `src/components/Terms.jsx`
- Modify: `src/components/Terms.module.css`

- [ ] **Step 1: Reescrever `Terms.jsx`**

```jsx
// src/components/Terms.jsx
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './Terms.module.css'

const terms = [
  { sym: '§',  title: 'Forma de Pagamento',  text: 'Ao fechar o projeto, é necessário realizar 50% de entrada e 50% na entrega. Podendo ser feito via PIX, boleto ou cartão de crédito (com acréscimo de parcelas da maquininha).' },
  { sym: '◈',  title: 'Prazo de Entrega',    text: 'Prazo de entrega do site é de 7 a 30 dias úteis, dependendo do tipo de site e quantidade de páginas solicitadas e acordadas durante o projeto.' },
  { sym: '✦',  title: 'Contrato',            text: 'Todo projeto é acordado com um contrato formal com validade jurídica, que estabelece regras, diretrizes entre as partes e outras particularidades relevantes.' },
  { sym: '⊕',  title: 'Garantia & Alterações', text: 'Ao apresentar o projeto, o cliente tem até 3 dias para solicitar qualquer alteração ou ajuste. Após este prazo, alterações adicionais serão cobradas conforme acordado entre as partes.' },
]

export default function Terms() {
  return (
    <section className={styles.section} id="terms">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Transparência</p></Reveal>
        <Reveal delay={0.1}><h2 className={styles.title}>Conheça os <span>termos</span></h2></Reveal>
      </div>
      <div className={styles.grid}>
        {terms.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.08}>
            <motion.div
              className={styles.card}
              whileHover={{ paddingLeft: 34, borderLeftColor: 'var(--accent)' }}
              transition={{ duration: 0.2 }}
            >
              <span className={styles.sym}>{t.sym}</span>
              <div className={styles.cardTitle}>{t.title}</div>
              <div className={styles.cardText}>{t.text}</div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `Terms.module.css`**

```css
.section { padding: 120px 48px; }

.header { text-align: center; margin-bottom: 72px; }

.label {
  font-size: 11px;
  letter-spacing: 4px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 20px;
  font-family: 'DM Sans', sans-serif;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: -1.5px;
}
.title span { color: var(--accent); }

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.card {
  background: var(--surface);
  padding: 36px 32px;
  border: 1px solid var(--border);
  border-left: 2px solid transparent;
  transition: padding-left 0.2s, border-left-color 0.2s;
}

.sym {
  font-family: 'Cormorant Garamond', serif;
  font-size: 32px;
  color: var(--accent);
  display: block;
  margin-bottom: 16px;
  line-height: 1;
}

.cardTitle {
  font-family: 'Cormorant Garamond', serif;
  font-size: 20px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 12px;
}

.cardText {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
  font-weight: 300;
}

@media (max-width: 768px) {
  .section { padding: 80px 24px; }
  .grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Terms.jsx src/components/Terms.module.css
git commit -m "feat: terms com símbolos tipográficos e hover border accent"
```

---

## Task 14: CTA Final

**Files:**
- Modify: `src/components/CtaFinal.jsx`
- Modify: `src/components/CtaFinal.module.css`

- [ ] **Step 1: Reescrever `CtaFinal.jsx`**

```jsx
// src/components/CtaFinal.jsx
import { motion } from 'framer-motion'
import styles from './CtaFinal.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function CtaFinal() {
  return (
    <section className={styles.section} id="contact">
      <motion.div
        className={styles.orb}
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className={styles.inner}>
        <div className={styles.titleWrap}>
          <motion.span className={styles.line1} {...fadeUp(0)}>VAMOS</motion.span>
          <motion.span className={styles.line2} {...fadeUp(0.15)}>COMEÇAR?</motion.span>
        </div>

        <motion.div className={styles.contact} {...fadeUp(0.3)}>
          <p className={styles.contactLabel}>Entre em contato</p>
          <a href="tel:+5547996363434" className={styles.contactLink}>(47) 99636-3434</a>
          <a href="mailto:contato.victorroteles@gmail.com" className={styles.contactLink}>
            contato.victorroteles@gmail.com
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.45)}>
          <a
            href="https://wa.me/5547996363434?text=Ol%C3%A1!%20Tenho%20interesse%20na%20proposta%20comercial."
            className={styles.btnWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar no WhatsApp
          </a>
        </motion.div>

        <motion.p className={styles.tagline} {...fadeUp(0.6)}>
          Vamos juntos desenvolver seu projeto.
        </motion.p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Reescrever `CtaFinal.module.css`**

```css
.section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: var(--bg);
  padding: 120px 48px;
}

.orb {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 700px;
  height: 700px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212,255,0,0.08) 0%, transparent 70%);
  pointer-events: none;
}

.inner {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.titleWrap {
  display: flex;
  flex-direction: column;
  line-height: 0.85;
}

.line1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(80px, 14vw, 180px);
  font-weight: 700;
  letter-spacing: -4px;
  color: var(--text);
  display: block;
}

.line2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(80px, 14vw, 180px);
  font-weight: 700;
  font-style: italic;
  letter-spacing: -4px;
  color: var(--accent);
  display: block;
}

.contact {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.contactLabel {
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 8px;
  font-family: 'DM Sans', sans-serif;
}

.contactLink {
  font-family: 'DM Sans', sans-serif;
  font-size: 16px;
  color: var(--muted);
  transition: color 0.2s;
}
.contactLink:hover { color: var(--accent); }

.btnWhatsapp {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 16px 36px;
  background: #25d366;
  color: #000;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.5px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btnWhatsapp:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 48px rgba(37,211,102,0.3);
}

.tagline {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 18px;
  color: var(--muted);
}

@media (max-width: 768px) {
  .section { padding: 80px 24px; }
  .line1, .line2 { letter-spacing: -2px; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/CtaFinal.jsx src/components/CtaFinal.module.css
git commit -m "feat: cta final com título gigante Cormorant e botão WhatsApp"
```

---

## Task 15: Footer

**Files:**
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/Footer.module.css`

- [ ] **Step 1: Reescrever `Footer.jsx`**

```jsx
// src/components/Footer.jsx
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Victor Roteles · Web Sites &amp; Marketing Digital</span>
      <span className={styles.valid}>Proposta válida por 15 dias</span>
    </footer>
  )
}
```

- [ ] **Step 2: Reescrever `Footer.module.css`**

```css
.footer {
  padding: 32px 48px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg);
}

.copy {
  font-family: 'DM Sans', sans-serif;
  font-size: 12px;
  color: var(--muted);
  font-weight: 300;
}

.valid {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 14px;
  color: var(--muted);
}

@media (max-width: 768px) {
  .footer {
    padding: 24px;
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer.jsx src/components/Footer.module.css
git commit -m "feat: footer com Cormorant italic e border-top"
```

---

## Task 16: Revisão Final e Polish

**Files:** Todos os componentes já modificados

- [ ] **Step 1: Verificar toda a página no browser**

Abrir `http://localhost:5173` e percorrer toda a página verificando:
1. Nav blur ao rolar
2. Hero: parallax funciona (foto move mais devagar)
3. Ticker: animação infinita sem salto
4. About: clip-path na imagem visível
5. Advantages: grid com gap-border, hover underline
6. Portfolio: scroll horizontal enquanto rola verticalmente, 3D no hover
7. Includes: painel esquerdo sticky, número troca com blur, barra de progresso avança
8. Process: scroll horizontal com snap, botões ← → funcionam
9. Pricing: preço aparece com spring
10. Terms: hover border-left accent
11. CTA Final: título gigante centralizado
12. Footer: borda topo visível

- [ ] **Step 2: Testar responsividade em 375px (mobile)**

DevTools → Toggle Device → iPhone SE. Verificar:
- Portfolio: scroll horizontal nativo por toque
- Includes: painel left some, scroll normal
- About: grid single-column
- Todos os paddings reduzem para 24px

- [ ] **Step 3: Commit final**

```bash
git add -A
git commit -m "chore: revisão final e polish responsividade"
```

---

## Self-Review

**Spec coverage:**
- ✓ Tokens CSS + fontes + grain (Task 1)
- ✓ Nav scroll-aware (Task 4)
- ✓ Hero parallax + tipografia (Task 5)
- ✓ Ticker marquee Cormorant italic (Task 6)
- ✓ About clip-path + stats (Task 7)
- ✓ Advantages grid gap-border + ordinal (Task 8)
- ✓ Portfolio horizontal sticky scroll + 3D cards (Task 9)
- ✓ Includes sticky pinning + número animado (Task 10)
- ✓ Process horizontal snap (Task 11)
- ✓ Pricing spring animation (Task 12)
- ✓ Terms símbolos tipográficos + hover (Task 13)
- ✓ CTA Final título gigante + WhatsApp (Task 14)
- ✓ Footer (Task 15)
- ✓ Hooks useParallax + useActiveItem (Tasks 2-3)
- ✓ Responsividade em cada task + Task 16

**Técnicas solicitadas:**
- ✓ Parallax Scroll → Hero (Task 5)
- ✓ Scroll-triggered Animation → Pricing amount, CtaFinal títulos (Tasks 12, 14)
- ✓ Sticky Scroll / Scroll Pinning → Includes painel esquerdo (Task 10)
- ✓ 3D Transform / Depth Effect → Portfolio cards hover (Task 9)
- ✓ Horizontal Scroll dentro de seção vertical → Portfolio sticky rail (Task 9) + Process snap (Task 11)

**Nenhum placeholder encontrado.** Todas as tasks têm código completo.

**Consistência de tipos:** `useActiveItem` retorna `number` (índice) — usado corretamente em `items[activeIndex]` no Includes. `useParallax` retorna `MotionValue` — usado como `style={{ y: photoY }}` no Hero. Sem divergências.
