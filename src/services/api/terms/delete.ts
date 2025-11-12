import { AxiosError } from 'axios'
import instance from '../set'
import { IError } from '@/common/models/error'

export const deleteTerms = async (id: string) => {
  try {
    const { status } = await instance.delete(`/terms/${id}`)
    return { status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
