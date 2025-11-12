import { AxiosError } from 'axios'
import instance from '../set'
import { IError } from '@/common/models/error'
import { IPlaceFetch } from '@/common/models/place'

export const updatePlace = async (place: IPlaceFetch, id: string) => {
  try {
    const { data, status } = await instance.patch(`/location/${id}`, place)
    return { data, status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
