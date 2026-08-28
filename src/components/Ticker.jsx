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
