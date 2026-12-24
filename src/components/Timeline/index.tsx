import React, { type ReactNode } from 'react'
import styles from './styles.module.css'

type TimelineItemProps = {
  date: string
  title: string
  place: string
  /** Etiqueta opcional, como "Trabalho" ou "Estudo" */
  tag?: string
  /** Começa aberta quando a página carrega */
  defaultOpen?: boolean
  children: ReactNode
}

export function TimelineItem({ date, title, place, tag, defaultOpen, children }: TimelineItemProps) {
  return (
    <li className={styles.item}>
      <p className={styles.date}>
        {date}
        {tag && <span className={styles.tag} data-tag={tag}>{tag}</span>}
      </p>
      <p className={styles.title}>{title}</p>
      <p className={styles.place}>{place}</p>
      <details className={styles.details} open={defaultOpen}>
        <summary className={styles.summary}>
          <span className={styles.more}>Ver detalhes</span>
          <span className={styles.less}>Ocultar detalhes</span>
          <span className="sr-only">{` de ${title}, ${place}`}</span>
        </summary>
        {children}
      </details>
    </li>
  )
}

/** Escreva as etapas da mais recente para a mais antiga. */
export default function Timeline({ children }: { children: ReactNode }) {
  return <ol className={styles.timeline}>{children}</ol>
}
