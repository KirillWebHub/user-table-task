import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { fetchUsers } from '../../api/user.api'
import ModalWindows from '../../components/ModalWindows/ModalWindows'
import { type User, type UserColumn } from '../../types/user.type'
import s from './Table.module.scss'

type SortDirection = 'none' | 'asc' | 'desc'

type SortState = {
  key: UserColumn['key'] | null
  direction: SortDirection
}

const PAGE_SIZE = 10
const MIN_COLUMN_WIDTH = 50

const sortFieldByColumn: Record<UserColumn['key'], string> = {
  lastName: 'lastName',
  firstName: 'firstName',
  patronymic: 'maidenName',
  age: 'age',
  gender: 'gender',
  phone: 'phone',
  email: 'email',
  country: 'address.country',
  city: 'address.city',
}

const columns: UserColumn[] = [
  { key: 'lastName', label: 'Фамилия' },
  { key: 'firstName', label: 'Имя' },
  { key: 'patronymic', label: 'Отчество' },
  { key: 'age', label: 'Возраст' },
  { key: 'gender', label: 'Пол' },
  { key: 'phone', label: 'Номер телефона' },
  { key: 'email', label: 'Email' },
  { key: 'country', label: 'Страна' },
  { key: 'city', label: 'Город' },
]

export default function Table() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [columnWidths, setColumnWidths] = useState<Partial<Record<UserColumn['key'], number>>>({})
  const [totalUsers, setTotalUsers] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortState, setSortState] = useState<SortState>({
    key: null,
    direction: 'none',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const resizeStateRef = useRef<{
    key: UserColumn['key']
    startX: number
    startWidth: number
  } | null>(null)

  const totalPages = useMemo(() => {
    if (totalUsers === 0) {
      return 1
    }

    return Math.ceil(totalUsers / PAGE_SIZE)
  }, [totalUsers])

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const state = resizeStateRef.current
      if (!state) {
        return
      }

      const width = Math.max(MIN_COLUMN_WIDTH, state.startWidth + event.clientX - state.startX)

      setColumnWidths((prev) => {
        if (prev[state.key] === width) {
          return prev
        }

        return { ...prev, [state.key]: width }
      })
    }

    const stopResize = () => {
      if (!resizeStateRef.current) {
        return
      }

      resizeStateRef.current = null
      document.body.style.removeProperty('cursor')
      document.body.style.removeProperty('user-select')
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', stopResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', stopResize)
      stopResize()
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const loadUsers = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const skip = (currentPage - 1) * PAGE_SIZE
        const sortBy = sortState.key ? sortFieldByColumn[sortState.key] : undefined
        const order = sortState.direction === 'none' ? undefined : sortState.direction

        const page = await fetchUsers({
          limit: PAGE_SIZE,
          skip,
          sortBy,
          order,
          signal: controller.signal,
        })

        setUsers(page.users)
        setTotalUsers(page.total)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }

        setError('Не удалось загрузить пользователей')
      } finally {
        setIsLoading(false)
      }
    }

    void loadUsers()

    return () => {
      controller.abort()
    }
  }, [currentPage, sortState.direction, sortState.key])

  const closeModal = () => {
    setSelectedUser(null)
  }

  const goToPrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1))
    closeModal()
  }

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
    closeModal()
  }

  const toggleSort = (columnKey: UserColumn['key']) => {
    setCurrentPage(1)
    closeModal()

    setSortState((prev) => {
      if (prev.key !== columnKey) {
        return { key: columnKey, direction: 'asc' }
      }

      if (prev.direction === 'asc') {
        return { key: columnKey, direction: 'desc' }
      }

      return { key: null, direction: 'none' }
    })
  }

  const getSortIcon = (columnKey: UserColumn['key']) => {
    if (sortState.key !== columnKey) {
      return '↕'
    }

    if (sortState.direction === 'asc') {
      return '↑'
    }

    if (sortState.direction === 'desc') {
      return '↓'
    }

    return '↕'
  }

  const onRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, user: User) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setSelectedUser(user)
    }
  }

  const startResize = (event: ReactMouseEvent<HTMLSpanElement>, columnKey: UserColumn['key']) => {
    event.preventDefault()
    event.stopPropagation()

    const th = event.currentTarget.parentElement
    if (!th) {
      return
    }

    resizeStateRef.current = {
      key: columnKey,
      startX: event.clientX,
      startWidth: th.getBoundingClientRect().width,
    }

    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }

  const getColumnStyle = (columnKey: UserColumn['key']): CSSProperties => {
    const width = columnWidths[columnKey]

    if (width) {
      return {
        width: `${width}px`,
        minWidth: `${MIN_COLUMN_WIDTH}px`,
      }
    }

    return {
      minWidth: `${MIN_COLUMN_WIDTH}px`,
    }
  }

  return (
    <>
      <section className={s.tableSection} aria-label="Таблица пользователей">
        <div className={s.tableHeader}>
          <h2 className={s.tableTitle}>Список пользователей</h2>
          <p className={s.tableDescription}>
            Все обязательные поля находятся в отдельных колонках.
          </p>
        </div>

        <div className={s.tableWrapper}>
          {isLoading && <p className={s.statusMessage}>Загрузка пользователей...</p>}

          {error && <p className={`${s.statusMessage} ${s.errorMessage}`}>{error}</p>}

          {!isLoading && !error && (
            <table className={s.table}>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.key} scope="col" style={getColumnStyle(column.key)}>
                      <button
                        type="button"
                        className={s.sortButton}
                        onClick={() => toggleSort(column.key)}
                      >
                        {column.label}
                        <span className={s.sortIcon} aria-hidden="true">
                          {getSortIcon(column.key)}
                        </span>
                      </button>

                      <span
                        className={s.resizeHandle}
                        role="separator"
                        aria-orientation="vertical"
                        aria-label={`Изменить ширину колонки ${column.label}`}
                        onMouseDown={(event) => startResize(event, column.key)}
                      />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className={s.tableRow}
                    tabIndex={0}
                    role="button"
                    onClick={() => setSelectedUser(user)}
                    onKeyDown={(event) => onRowKeyDown(event, user)}
                    aria-label={`Открыть подробности пользователя ${user.lastName} ${user.firstName}`}
                  >
                    {columns.map((column) => (
                      <td key={`${user.id}-${column.key}`} style={getColumnStyle(column.key)}>
                        {user[column.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!isLoading && !error && (
          <div className={s.pagination}>
            <p className={s.paginationInfo}>
              Показано {users.length} из {totalUsers}
            </p>

            <div className={s.paginationControls}>
              <button
                type="button"
                className={s.pageButton}
                onClick={goToPrevPage}
                disabled={currentPage === 1}
              >
                Назад
              </button>

              <span className={s.pageIndicator}>
                Страница {currentPage} из {totalPages}
              </span>

              <button
                type="button"
                className={s.pageButton}
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                Вперёд
              </button>
            </div>
          </div>
        )}
      </section>

      <ModalWindows user={selectedUser} isOpen={selectedUser !== null} onClose={closeModal} />
    </>
  )
}
