import instance from '../set'

export const deleteTask = async (id: string) => {
  try {
    const { data, status } = await instance.delete(`/clock-lists/${id}`)
    return data
  } catch (e) {
    console.log(e)
  }
}
