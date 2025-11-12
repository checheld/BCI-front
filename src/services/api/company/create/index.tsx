import { AxiosError } from 'axios'
import instance from '../../set'
import { ICompany } from '@/common/models/company'
import { IError } from '@/common/models/error'

export const addCompany = async (company: ICompany) => {
  try {
    const { status } = await instance.post('/company', company)
    return { status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
