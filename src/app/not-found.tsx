import Link from 'next/link'
import { DeveloperCredit } from '@/components/developer-credit'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/">Iasmin Portugal</Link>
        <span>Psicologia clínica</span>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>Erro 404</p>
        <h1>Página não encontrada</h1>
        <p>O endereço que você procurou não está disponível. Volte para a página inicial de Iasmin Portugal.</p>
        <Link className={styles.homeLink} href="/">
          Voltar ao início
        </Link>
      </main>

      <footer>
        <DeveloperCredit />
      </footer>
    </div>
  )
}
