import { ICompanyFetch } from '../company'

export interface IUser {
  readonly id: string
  email: string
  phone: string
  firstName: string
  lastName: string
  role: string
  company: ICompanyFetch
  createdAt: string
  updatedAt: string
}
