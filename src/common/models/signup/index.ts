export type Role = 'ADMIN' | 'USER'

export interface ISignup {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  role: Role
}
