import axios, { AxiosError } from 'axios'
import { ILogin } from '@/common/models/login'
import { IError } from '@/common/models/error'

export const login = async (user: ILogin) => {
  try {
    const { data, status } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, user)
    return { data, status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
