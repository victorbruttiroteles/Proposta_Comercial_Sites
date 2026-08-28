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
