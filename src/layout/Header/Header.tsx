import s from './Header.module.scss'

const githubProfileUrl = 'https://github.com/KirillWebHub'

export default function Header() {
  return (
    <header className={s.header}>
      <div className={s.headerContent}>
        {/* Todo: Текстовое содержимое карточки */}
        <div className={s.textBlock}>
          <span className={s.kicker}>Тестовое задание</span>
          <h1 className={s.title}>Стажёр JavaScript</h1>
          <p className={s.subtitle}>Таблица пользователей</p>
        </div>

        <a
          className={s.githubBadge}
          href={githubProfileUrl}
          target="_blank"
          rel="noreferrer"  
          aria-label="Перейти по ссылке"
        >
          <img className={s.githubIcon} src="/icon.svg" alt="" aria-hidden="true" />
          <span>@KirillWebHub</span>
        </a>
      </div>
    </header>
  )
}
