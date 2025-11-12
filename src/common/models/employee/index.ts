export interface IEmployee {
  firstName: string
  lastName: string
  phone: string
  companyId?: string
  photo: string
}

export interface IEmployeeFetch extends IEmployee {
  readonly id: string
  terms: boolean
  created_at: Date
  updated_at: Date
}

export type IEmployeeEdit = Pick<IEmployee, 'firstName' | 'lastName' | 'phone'>
