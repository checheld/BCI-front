'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { signup } from '@/services/api/login/signup'
import { ISignup } from '@/common/models/signup'

interface SignupStore {
  isLoading: boolean
  result: number | null
  setIsLoading: (isLoading: boolean) => Promise<void>
  signup: (value: ISignup) => Promise<void>
  isTermsAgreed: boolean
  setIsTermsAgreed: (isLoading: boolean) => Promise<void>
  termsColor: 'default' | 'error'
  setTermsColor: (color: 'default' | 'error') => Promise<void>
  error: string
}

export const useSignupStore = create<SignupStore>()(
  devtools(
    immer(set => ({
      isLoading: false,
      result: null,
      isTermsAgreed: false,
      termsColor: 'default',
      error: '',
      setIsLoading: async isLoading => set({ isLoading: isLoading }),
      setIsTermsAgreed: async isTermsAgreed =>
        set({
          isTermsAgreed: isTermsAgreed,
          termsColor: 'default'
        }),
      setTermsColor: async termsColor => set({ termsColor: termsColor }),
      signup: async (user: ISignup) => {
        try {
          const res = await signup(user)
          set({ result: res.status, error: res.error })
        } catch (error) {
          set({ result: 400 })
        }
      }
    }))
  )
)
