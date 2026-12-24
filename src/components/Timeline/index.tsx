import React, { Children, type ReactElement, type ReactNode, isValidElement, useState } from 'react'
import styles from './styles.module.css'

type TimelineItemProps = {
  date: string
  icon: string
  title: string
  place: string
  /** Começa aberta quando a página carrega */
  defaultOpen?: boolean
  children: ReactNode
}

/** Guarda os dados de uma etapa. Quem desenha a etapa é a Timeline. */
export function TimelineItem({ children }: TimelineItemProps) {
  return <>{children}</>
}

export default function Timeline({ children }: { children: ReactNode }) {
  const items = Children.toArray(children).filter((child): child is ReactElement<TimelineItemProps> =>
    isValidElement(child),
  )
  const [open, setOpen] = useState(() => items.map(item => Boolean(item.props.defaultOpen)))
  const allOpen = open.every(Boolean)

  const setItem = (index: number, value: boolean) =>
    setOpen(current => (current[index] === value ? current : current.map((isOpen, i) => (i === index ? value : isOpen))))

  return (
    <div className={styles.timeline}>
      <button type="button" className={styles.toggleAll} onClick={() => setOpen(items.map(() => !allOpen))}>
        {allOpen ? 'Fechar todas' : 'Abrir todas'}
      </button>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const { date, icon, title, place } = item.props
          return (
            <li key={item.key} className={styles.item}>
              <span className={styles.icon} aria-hidden="true">{icon}</span>
              <details open={open[index]} onToggle={event => setItem(index, event.currentTarget.open)}>
                <summary className={styles.summary}>
                  <span className={styles.date}>{date}</span>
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
