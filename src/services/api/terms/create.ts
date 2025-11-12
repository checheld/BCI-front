import { AxiosError } from 'axios'
import instance from '../set'
import { ITerms } from '@/common/models/terms'
import { IError } from '@/common/models/error'

export const createTerms = async (terms: ITerms) => {
  try {
    const { data, status } = await instance.post('/terms', terms)
    return { data: data, status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
