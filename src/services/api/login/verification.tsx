import axios, { AxiosError } from 'axios'
import { IVerify } from '@/common/models/login'
import { IError } from '@/common/models/error'

export const verify = async (verify: IVerify) => {
  try {
    const { data, status } = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login/verification`,
      verify
    )
    return { data: data, status: status, error: '' }
  } catch (e) {
    console.log(e)
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
