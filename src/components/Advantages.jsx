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
