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
