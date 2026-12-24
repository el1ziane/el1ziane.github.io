import React, { type CSSProperties, Children, type ReactElement, type ReactNode, isValidElement, useState } from 'react'
import styles from './styles.module.css'

type Kind = 'work' | 'study'

const KIND_LABEL: Record<Kind, string> = { work: 'Trabalho', study: 'Estudos' }

type TimelineItemProps = {
  /** Define a coluna: trabalho à esquerda, estudos à direita */
  kind: Kind
  date: string
  icon: string
  title: string
  place: string
  /** No computador, fica na mesma linha da etapa anterior, na outra coluna */
  parallel?: boolean
  /** Começa aberta quando a página carrega */
  defaultOpen?: boolean
  children: ReactNode
}

/** Guarda os dados de uma etapa. Quem desenha a etapa é a Timeline. */
export function TimelineItem({ children }: TimelineItemProps) {
  return <>{children}</>
}

/** Escreva as etapas em ordem de início. */
export default function Timeline({ children }: { children: ReactNode }) {
  const items = Children.toArray(children).filter((child): child is ReactElement<TimelineItemProps> =>
    isValidElement(child),
  )
  const [open, setOpen] = useState(() => items.map(item => Boolean(item.props.defaultOpen)))
  let row = 0
  const rows = items.map(item => (item.props.parallel ? row : ++row))
  const allOpen = open.every(Boolean)

  const setItem = (index: number, value: boolean) =>
    setOpen(current => (current[index] === value ? current : current.map((isOpen, i) => (i === index ? value : isOpen))))

  return (
    <div className={styles.timeline}>
      <button type="button" className={styles.toggleAll} onClick={() => setOpen(items.map(() => !allOpen))}>
        {allOpen ? 'Fechar todas' : 'Abrir todas'}
      </button>
      <div className={styles.headings} aria-hidden="true">
        <span>{`💼 ${KIND_LABEL.work}`}</span>
        <span>{`🎓 ${KIND_LABEL.study}`}</span>
      </div>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const { kind, date, icon, title, place } = item.props
          return (
            <li
              key={item.key}
              className={styles.item}
              data-kind={kind}
              style={{ '--timeline-row': rows[index] } as CSSProperties}
            >
              <span className={styles.icon} aria-hidden="true">{icon}</span>
              <details open={open[index]} onToggle={event => setItem(index, event.currentTarget.open)}>
                <summary className={styles.summary}>
                  <span className={styles.date}>
                    <span className={styles.kind}>{`${KIND_LABEL[kind]} · `}</span>
                    {date}
                  </span>
                  <span className={styles.title}>{title}</span>
                  <span className={styles.place}>{place}</span>
                </summary>
                <div className={styles.content}>{item}</div>
              </details>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
