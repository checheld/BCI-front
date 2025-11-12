import { IEmployee } from '../employee'
import { IPlace } from '../place'
import { IShift } from '../shift'
import { ITerms } from '../terms'

export interface ICompany {
  description: string
  timezone: number
  userId: string
}

export interface ICompanyFetch extends ICompany {
  readonly id: string
  terms: ITerms[]
  employers: IEmployee[]
  shifts: IShift[]
  locations: IPlace[]
  created_at: Date
  updated_at: Date
}
