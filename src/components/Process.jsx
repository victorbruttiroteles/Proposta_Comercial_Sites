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
        <div>
          <Reveal><p className={styles.label}>Jornada</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className={styles.title}>Processo de <span>desenvolvimento</span></h2>
          </Reveal>
        </div>
        <div className={styles.navBtns}>
          <button className={styles.navBtn} onClick={() => scroll(-1)} aria-label="Anterior">←</button>
          <button className={styles.navBtn} onClick={() => scroll(1)} aria-label="Próximo">→</button>
        </div>
      </div>

      <div className={styles.rail} ref={railRef}>
        {steps.map((step) => (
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
