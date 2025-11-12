import { IShiftFetch } from '../shift'

export interface IPlace {
  companyId: string
  timezone: number
  lt: string
  lg: string
  name: string
}

export interface IPlaceFetch extends IPlace {
  readonly id: string
  shift: IShiftFetch[]
  created_at?: Date
  updated_at?: Date
}
