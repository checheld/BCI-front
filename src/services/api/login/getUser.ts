import { AxiosError } from 'axios'
import instance from '../set'
import { IError } from '@/common/models/error'

export const getUser = async (id: string) => {
  try {
    const { data, status } = await instance.get(`/user/${id}`)
    return { data, status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
