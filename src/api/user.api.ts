import {
  type ApiUser,
  type ApiUsersResponse,
  type User,
  type UsersPage,
} from '../types/user.type'

const USERS_URL = 'https://dummyjson.com/users'

type FetchUsersParams = {
  limit: number
  skip: number
  sortBy?: string
  order?: 'asc' | 'desc'
  signal?: AbortSignal
}

const toAppUser = (apiUser: ApiUser): User => ({
  id: apiUser.id,
  lastName: apiUser.lastName,
  firstName: apiUser.firstName,
  patronymic: apiUser.maidenName ?? '-',
  age: apiUser.age,
  gender: apiUser.gender === 'male' ? 'Мужской' : 'Женский',
  phone: apiUser.phone,
  email: apiUser.email,
  country: apiUser.address.country,
  city: apiUser.address.city,
  height: apiUser.height,
  weight: apiUser.weight,
  avatar: apiUser.image,
  address: {
    address: apiUser.address.address,
    city: apiUser.address.city,
    state: apiUser.address.state,
    stateCode: apiUser.address.stateCode,
    postalCode: apiUser.address.postalCode,
    country: apiUser.address.country,
  },
})

export async function fetchUsers({
  limit,
  skip,
  sortBy,
  order,
  signal,
}: FetchUsersParams): Promise<UsersPage> {
  const query = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  })

  if (sortBy && order) {
    query.set('sortBy', sortBy)
    query.set('order', order)
  }

  const res = await fetch(`${USERS_URL}?${query.toString()}`, { signal })

  if (!res.ok) {
    throw new Error(`Ошибка API: ${res.status}`)
  }

  const data: ApiUsersResponse = await res.json()

  return {
    users: data.users.map(toAppUser),
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  }
}
