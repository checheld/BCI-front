import { AxiosError } from 'axios'
import instance from '../set'
import { IShift } from '@/common/models/shift'
import { IError } from '@/common/models/error'

export const createShift = async (shift: IShift) => {
  try {
    const { status } = await instance.post('/shift', shift)
    return { status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
