'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { login } from '@/services/api/login/login'
import { verify } from '@/services/api/login/verification'
import { resend } from '@/services/api/login/resend'
import { addCompany } from '@/services/api/company/create'
import { getUser } from '@/services/api/login/getUser'
import { ILogin, IVerify } from '@/common/models/login'
import { IUser } from '@/common/models/user'
import { ICompany } from '@/common/models/company'

interface LoginStore {
  value: string
  email: string
  user: IUser | null
  isOpenModal: boolean
  isLoading: boolean
  result: {
    user: number | null
    company: number | null
    verify: number | null
    resend: number | null
  }
  error: string
  isToken: boolean
  isResend: boolean
  setValue: (value: string) => Promise<void>
  setIsLoading: (isLoading: boolean) => Promise<void>
  setIsOpenModal: (open: boolean) => Promise<void>
  setIsResend: (isLoading: boolean) => Promise<void>
  setIsToken: (value: boolean) => Promise<void>
  getUser: (id: string) => Promise<void>
  addCompany: (company: ICompany) => Promise<void>
  login: (value: ILogin) => Promise<void>
  onVerify: (value: IVerify) => Promise<void>
  onResend: (value: string) => Promise<void>
  logout: () => Promise<void>
  clear: () => Promise<void>
}

export const useLoginStore = create<LoginStore>()(
  devtools(
    immer(set => ({
      value: '',
      isLoading: false,
      isOpenModal: false,
      result: {
        user: null,
        company: null,
        verify: null,
        resend: null
      },
      isToken: false,
      isResend: false,
      email: '',
      user: null,
      error: '',
      setValue: async value => set({ value: value }),
      setIsLoading: async isLoading => set({ isLoading: isLoading }),
      setIsOpenModal: async open => set({ isOpenModal: open }),
      setIsToken: async isToken => set({ isToken: isToken }),
      setIsResend: async isResend => set({ isResend: isResend }),
      getUser: async id => {
        try {
          const res = await getUser(id)
          set(state => ({
            user: res.data,
            result: { ...state.result, user: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({ ...state.result, user: null }))
        }
      },
      addCompany: async company => {
        try {
          const res = await addCompany(company)
          set(state => ({
            ...state,
            result: { ...state.result, company: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({ ...state.result, company: null }))
        }
      },
      login: async value => {
        try {
          const res = await login(value)
          set(state => ({
            result: { ...state.result, user: res.status },
            email: res.data,
            error: res.error
          }))
          enqueueSnackbar('Verification code is sending to your Whatsapp', {
            variant: 'success',
            preventDuplicate: true
          })
        } catch (error) {
          set(state => ({
            isToken: false,
            result: { ...state.result, user: 400 }
          }))
          enqueueSnackbar('Login was failed', {
            variant: 'error',
            preventDuplicate: true
          })
        }
      },
      onVerify: async value => {
        try {
          const res = await verify(value)
          localStorage.setItem('bc-token', res.data.accessToken)
          set(state => ({
            user: res.data.user,
            result: { ...state.result, verify: res.status },
            error: res.error,
            isToken: true
          }))
          enqueueSnackbar('Verify was successful', {
            variant: 'success',
            preventDuplicate: true
          })
        } catch (error) {
          set(state => ({
            isToken: false,
            isLoading: false,
            result: { ...state.result, verify: 400 }
          }))
          enqueueSnackbar('Verify was failed', {
            variant: 'error',
            preventDuplicate: true
          })
        }
      },
      onResend: async value => {
        try {
          const res = await resend(value)
          enqueueSnackbar('Verification code is sending to your Whatsapp', {
            variant: 'success',
            preventDuplicate: true
          })
          set(state => ({
            result: { ...state.result, resend: res.status },
            isResend: false,
            error: res.error,
            isToken: true
          }))
        } catch (error) {
          set(state => ({
            isToken: false,
            result: { ...state.result, resend: 400 }
          }))
        }
      },
      logout: async () => {
        localStorage.removeItem('bc-token')
        set(state => ({
          result: { ...state.result, user: null },
          isToken: false
        }))
      },
      clear: async () => set(state => ({ ...state.result, user: null }))
    }))
  )
)
