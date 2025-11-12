import axios, { AxiosInstance } from 'axios'

const instance: AxiosInstance = axios.create({ baseURL: `${process.env.NEXT_PUBLIC_API_URL}` })

instance.interceptors.request.use(config => {
  config.headers!.Authorization = `${localStorage.getItem('bc-token')}`
  return config
})

instance.interceptors.response.use(
  response => response,
  error => {
    console.log('error', error)
    if (error.response.status === 401) {
      localStorage.removeItem('bc-token')
    }
  }
)

export default instance
