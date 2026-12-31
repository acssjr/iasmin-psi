import Image from 'next/image'
import styles from './developer-credit.module.css'

const CREDIT_URL = 'https://www.antoniojr.com.br'

export function DeveloperCredit() {
  return (
    <p className={styles.credit} data-developer-credit>
      <span>Site desenvolvido por</span>
      <a
        className={styles.brand}
        href={CREDIT_URL}
        target="_blank"
        rel="noopener"
      >
        <Image
          className={styles.logo}
          src="/brand/credito/antonio-junior.svg"
          width={23}
          height={26}
          alt=""
          unoptimized
        />
        <strong>Antônio Júnior</strong>
        <i aria-hidden="true" />
        <span>Design &amp; Estratégia</span>
        <Image
          className={styles.verified}
          src="/brand/credito/verified.svg"
          width={16}
          height={16}
          alt="Verificado"
          unoptimized
        />
      </a>
    </p>
  )
}
