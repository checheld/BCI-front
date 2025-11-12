import { ITask } from '@/common/models/task'
import instance from '../set'

export const createTask = async (task: ITask) => {
  try {
    const { data, status } = await instance.post('/clock-lists', task)
    return data
  } catch (e) {
    console.log(e)
  }
}
