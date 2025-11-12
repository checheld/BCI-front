import { ITaskFetch } from '@/common/models/task'
import instance from '../set'

export const updateTask = async (task: ITaskFetch, id: string) => {
  try {
    const { data, status } = await instance.put(`/clock-lists/${id}`, task)
    return data
  } catch (e) {
    console.log(e)
  }
}
