import axios, { AxiosError } from 'axios'
import { IError } from '@/common/models/error'

export const resend = async (value: string) => {
  try {
    const { status } = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login/verification/resend`,
      value
    )
    return { status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
