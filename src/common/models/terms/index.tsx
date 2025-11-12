export interface ITerms {
  companyId: string
  title: string
  description: string
}

export interface ITermsFetch extends ITerms {
  readonly id: string
  createdAt: string
  updatedAt: string
}
