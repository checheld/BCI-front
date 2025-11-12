import instance from '../set'

export const getAllTasks = async (companyId: string) => {
  try {
    const { data, status } = await instance.get(`/clock-lists/company/${companyId}`)
    return data
  } catch (e) {
    console.log(e)
  }
}
