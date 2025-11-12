import { IPlaceFetch } from '../place'

export interface ICheckIn {
  startAt: Date
  lt: string
  lg: string
  compareFace: boolean
  shiftId: string
  employerId: string
}

export interface ICheckInFetch extends ICheckIn {
  readonly id: string
  createdAt: Date
  updatedAt: Date
}

export interface ICheckOut {
  endAt: Date
  lt: string
  lg: string
  compareFace: boolean
  shiftId: string
  employerId: string
}

export interface ICheckOutFetch extends ICheckOut {
  readonly id: string
  createdAt: Date
  updatedAt: Date
}

export interface IShift {
  companyId: string
  locationId: string
  employerId: string
  description: string
  status: string
  startAt: Date | string
  endAt: Date | string
  checkIn: ICheckInFetch[]
  checkOut: ICheckOutFetch[]
}

export interface IShiftFetch extends IShift {
  readonly id: string
  createdAt: Date
  updatedAt: Date
}

export interface ICalendarShiftFetch extends IPlaceFetch {
  readonly id: string
  totalHours: string
  shifts: IShiftFetch[][][]
}
