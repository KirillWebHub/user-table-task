export type UserGender = 'Мужской' | 'Женский'

export type UserAddress = {
  address: string
  city: string
  state: string
  stateCode: string
  postalCode: string
  country: string
}

export type User = {
  id: number
  lastName: string
  firstName: string
  patronymic: string
  age: number
  gender: UserGender
  phone: string
  email: string
  country: string
  city: string
  height: number
  weight: number
  avatar: string
  address: UserAddress
}

export type UserTableKey =
  | 'lastName'
  | 'firstName'
  | 'patronymic'
  | 'age'
  | 'gender'
  | 'phone'
  | 'email'
  | 'country'
  | 'city'

export type ApiUser = {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: 'male' | 'female'
  email: string
  phone: string
  image: string
  height: number
  weight: number
  address: {
    address: string
    city: string
    state: string
    stateCode: string
    postalCode: string
    country: string
  }
}

export type UserColumn = {
  key: UserTableKey
  label: string
}

export type ApiUsersResponse = {
  users: ApiUser[]
  total: number
  skip: number
  limit: number
}

export type UsersPage = {
  users: User[]
  total: number
  skip: number
  limit: number
}
