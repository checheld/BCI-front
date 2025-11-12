import { AxiosError } from 'axios'
import instance from '../set'
import { IEmployee } from '@/common/models/employee'
import { IError } from '@/common/models/error'

export const createEmployee = async (employee: IEmployee) => {
  try {
    const { data, status } = await instance.post('/employer', employee)
    return { data: data, status: status, error: '' }
  } catch (e) {
    const error = (e as AxiosError).response!.data! as IError
    return { status: error.statusCode, error: error.message }
  }
}
