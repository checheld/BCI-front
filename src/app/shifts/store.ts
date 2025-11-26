'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { getCalendar } from '@/services/api/shift/getCalendar'
import { ICalendarShiftFetch, IShift, IShiftFetch } from '@/common/models/shift'
import { deleteShift } from '@/services/api/shift/delete'
import { updateShift } from '@/services/api/shift/update'
import { createShift } from '@/services/api/shift/create'

interface ShiftStore {
  isLoading: {
    get: boolean
    add: boolean
    update: boolean
    delete: boolean
  }
  result: {
    get: number | null
    add: number | null
    update: number | null
    delete: number | null
  }
  shifts: ICalendarShiftFetch[]
  copiedShift: IShiftFetch | null
  getCalendar: (date: string) => Promise<void>
  setShifts: (shifts: ICalendarShiftFetch[]) => Promise<void>
  copyShift: (date: IShiftFetch | null) => Promise<void>
  addShift: (shift: IShift) => Promise<void>
  updateShift: (shift: Partial<IShift>, id: string) => Promise<void>
  deleteShift: (id: string) => Promise<void>
}

export const useShiftStore = create<ShiftStore>()(
  devtools(
    immer(set => ({
      isLoading: {
        get: false,
        add: false,
        update: false,
        delete: false
      },
      result: {
        get: null,
        add: null,
        update: null,
        delete: null
      },
      shifts: [],
      copiedShift: null,
      copyShift: async shift => set({ copiedShift: shift }),
      getCalendar: async date => {
        try {
          set(state => ({ isLoading: { ...state.isLoading, get: true }, result: {} }))
          const res = await getCalendar(date)
          if (Array.isArray(res.data)) set({ shifts: res.data })
          else {
            set({ shifts: [] })
            enqueueSnackbar(res.data, { variant: 'info', preventDuplicate: true })
          }
          set(state => ({
            isLoading: { ...state.isLoading, get: false },
            result: { ...state.result, get: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoading, get: false },
            result: { ...state.result, get: 400 }
          }))
        }
      },
      setShifts: async shifts => set({ shifts: shifts }),
      addShift: async shift => {
        try {
          set(state => ({ isLoading: { ...state.isLoading, add: true } }))
          const res = await createShift(shift)
          set(state => ({
            isLoading: { ...state.isLoading, add: false },
            result: { ...state.result, add: res.status },
            error: res.error
          }))
          enqueueSnackbar('Shift was created', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoading, add: false },
            result: { ...state.result, add: 400 }
          }))
          enqueueSnackbar('Failed to create shift', { variant: 'error', preventDuplicate: true })
        }
      },
      updateShift: async (shift, id) => {
        try {
          set(state => ({ isLoading: { ...state.isLoading, update: true } }))
          const res = await updateShift(shift, id)
          set(state => ({
            isLoading: { ...state.isLoading, update: false },
            result: { ...state.result, update: res.status },
            error: res.error
          }))
          enqueueSnackbar('Shift was edited', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoading, update: false },
            result: { ...state.result, update: 400 }
          }))
          enqueueSnackbar('Failed to edit shift', { variant: 'error', preventDuplicate: true })
        }
      },
      deleteShift: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoading, delete: true } }))
          const res = await deleteShift(id)
          set(state => ({
            isLoading: { ...state.isLoading, delete: false },
            result: { ...state.result, delete: res.status },
            error: res.error
          }))
          enqueueSnackbar('Shift successfully deleted', {
            variant: 'success',
            preventDuplicate: true
          })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoading, delete: false },
            result: { ...state.result, delete: 400 }
          }))
          enqueueSnackbar('Failed to delete shift', { variant: 'success', preventDuplicate: true })
        }
      }
    }))
  )
)
