import { useEffect } from 'react'

import { type User } from '../../types/user.type'
import s from './ModalWindows.module.scss'

type ModalWindowsProps = {
  user: User | null
  isOpen: boolean
  onClose: () => void
}

export default function ModalWindows({ user, isOpen, onClose }: ModalWindowsProps) {
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !user) {
    return null
  }

  const fullName = `${user.lastName} ${user.firstName} ${user.patronymic}`

  return (
    <div className={s.overlay} role="presentation" onClick={onClose}>
      <section
        className={s.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={s.closeButton} onClick={onClose} aria-label="Закрыть окно">
          ×
        </button>

        <div className={s.header}>
          <img className={s.avatar} src={user.avatar} alt={`Аватар пользователя ${fullName}`} />

          <div>
            <h3 id="user-modal-title" className={s.title}>
              {fullName}
            </h3>
            <p className={s.subtitle}>Подробная информация о пользователе</p>
          </div>
        </div>

        <dl className={s.detailsGrid}>
          <div className={s.detailItem}>
            <dt>Возраст</dt>
            <dd>{user.age}</dd>
          </div>

          <div className={s.detailItem}>
            <dt>Телефон</dt>
            <dd>{user.phone}</dd>
          </div>

          <div className={s.detailItem}>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>

          <div className={s.detailItem}>
            <dt>Рост</dt>
            <dd>{user.height} см</dd>
          </div>

          <div className={s.detailItem}>
            <dt>Вес</dt>
            <dd>{user.weight} кг</dd>
          </div>

          <div className={`${s.detailItem} ${s.fullWidth}`}>
            <dt>Адрес</dt>
            <dd className={s.addressBlock}>
              <span>{user.address.address}</span>
              <span>
                {user.address.city}, {user.address.state} ({user.address.stateCode})
              </span>
              <span>
                {user.address.postalCode}, {user.address.country}
              </span>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
