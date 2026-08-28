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
