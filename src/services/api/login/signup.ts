import axios, { AxiosError } from 'axios'
import { ISignup } from '@/common/models/signup'
import { IError } from '@/common/models/error'

export const signup = async (user: ISignup) => {
  try {
    const { status } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/signup`, user)
    return { status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
