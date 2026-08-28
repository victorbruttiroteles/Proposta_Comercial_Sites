import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Victor Roteles · Web Sites &amp; Marketing Digital</span>
      <span className={styles.valid}>Proposta válida por 15 dias</span>
    </footer>
  )
}
