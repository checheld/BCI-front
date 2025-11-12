import { AxiosError } from 'axios'
import instance from '../set'
import { IError } from '@/common/models/error'

export const getAllEmployees = async (id: string) => {
  try {
    const { data, status } = await instance.get(`/employer/all/${id}`)
    return { data, status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
