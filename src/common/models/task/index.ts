export interface ITask {
  company_id: string
  shift_id: string
  items: ITaskChecklistItem[]
  enabled: boolean
  header: string
  body: string
  footer?: string
  button?: string
  sections?: string
}

export interface ITaskFetch extends ITask {
  readonly _id: string
}

export interface ITaskChecklistItem {
  readonly _id?: string
  label: string
}
