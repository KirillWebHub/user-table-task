# User Table JS

Тестовый проект на React + TypeScript: интерактивная таблица пользователей с загрузкой данных из API `dummyjson.com`.

## Стек

- `React 19`
- `TypeScript`
- `Vite`
- `SCSS Modules`
- `ESLint`

## Реализованный функционал

- Загрузка пользователей с API (`fetch`, `async/await`, `AbortController`)
- Таблица с колонками:
  - Фамилия, Имя, Отчество, Возраст, Пол, Номер телефона, Email, Страна, Город
- Серверная пагинация (`limit` / `skip`)
- Сортировка по колонкам с 3 состояниями:
  - по возрастанию
  - по убыванию
  - без сортировки
- Модальное окно по клику на строку с подробной информацией:
  - ФИО, возраст, полный адрес, рост, вес, телефон, email, аватар
- Изменение ширины колонок (drag-and-drop)
  - минимальная ширина: `50px`
- Адаптивные стили + единая визуальная палитра проекта

## Карта требований

| Требование | Статус | Где реализовано |
| --- | --- | --- |
| Таблица пользователей | Готово | `src/layout/Table/Table.tsx` |
| Пагинация | Готово | `src/layout/Table/Table.tsx`, `src/api/user.api.ts` |
| Сортировка (asc/desc/none) | Готово | `src/layout/Table/Table.tsx`, `src/api/user.api.ts` |
| Модальное окно по клику на строку | Готово | `src/components/ModalWindows/ModalWindows.tsx` |
| Полные данные пользователя в модалке | Готово | `src/types/user.type.ts`, `src/api/user.api.ts` |
| Изменение ширины колонок (min 50px) | Готово | `src/layout/Table/Table.tsx` |

## Структура проекта

```text
src/
  api/
    user.api.ts                # Запросы к API и маппинг ApiUser -> User
  components/
    ModalWindows/
      ModalWindows.tsx         # Модальное окно пользователя
      ModalWindows.module.scss
  layout/
    Header/
      Header.tsx
      Header.module.scss
    Table/
      Table.tsx                # Таблица, сортировка, пагинация, resize колонок
      Table.module.scss
  types/
    user.type.ts               # Типы доменной модели и API
```

## Как запустить

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

### 3. Production-сборка

```bash
npm run build
```

### 4. Локальный предпросмотр production-сборки

```bash
npm run preview
```

## Доступные npm-скрипты

- `npm run dev` — запуск Vite dev-сервера
- `npm run build` — TypeScript check + production build
- `npm run preview` — предпросмотр production-сборки
- `npm run lint` — запуск ESLint

## API

Источник данных:

- `https://dummyjson.com/users`

Используемые query-параметры:

- `limit` — размер страницы
- `skip` — смещение для пагинации
- `sortBy` — поле сортировки
- `order` — направление сортировки (`asc` / `desc`)

Пример запроса:

```text
https://dummyjson.com/users?limit=10&skip=20&sortBy=age&order=desc
```

## Примечания

- Ширина колонок задается пользователем во время сессии (в текущей реализации не сохраняется после перезагрузки страницы).
- Модальное окно закрывается:
  - по клику вне окна
  - по кнопке закрытия
  - по клавише `Esc`

## GitHub Pages

- Проект подготовлен для деплоя в GitHub Pages через GitHub Actions:
  - workflow: `.github/workflows/deploy.yml`
  - base path: `'/user-table-task/'` в `vite.config.ts`
- После пуша в ветку `main` приложение будет доступно по адресу:
  - `https://kirillwebhub.github.io/user-table-task/`
