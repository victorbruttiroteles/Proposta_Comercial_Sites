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
