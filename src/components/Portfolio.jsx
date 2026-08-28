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
      onHoverEnd={() => {
        if (vidRef.current) {
          vidRef.current.pause()
          vidRef.current.currentTime = 0
        }
      }}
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
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Portfólio</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>Projetos que <span>transformam negócios</span></h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.sub}>Cada site entregue com estratégia, design e resultado.</p>
        </Reveal>
      </div>

      <div className={styles.stickyWrapper} ref={sectionRef}>
        <div className={styles.stickyInner}>
          <motion.div className={styles.rail} style={{ x }}>
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </motion.div>
        </div>
      </div>

      <Reveal>
        <div className={styles.platformWrap}>
          <PlatformLogos />
        </div>
      </Reveal>
    </section>
  )
}
