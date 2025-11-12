import { AxiosError } from 'axios'
import instance from '../set'
import { IPlace } from '@/common/models/place'
import { IError } from '@/common/models/error'

export const createPlace = async (place: IPlace) => {
  try {
    const { data, status } = await instance.post('/location', place)
    return { data: data, status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
