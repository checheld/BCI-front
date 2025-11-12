'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { getAllTerms } from '@/services/api/terms/getAll'
import { updateTerms } from '@/services/api/terms/update'
import { deleteTerms } from '@/services/api/terms/delete'
import { createTerms } from '@/services/api/terms/create'
import { ITerms, ITermsFetch } from '@/common/models/terms'

interface TermsStore {
  isLoadingTerms: {
    get: boolean
    add: boolean
    update: boolean
    delete: boolean
  }
  resultTerms: {
    get: number | null
    add: number | null
    update: number | null
    delete: number | null
  }
  terms: ITermsFetch[]
  editedTerms: ITermsFetch | null
  openModal: boolean
  error: string
  getAllTerms: () => Promise<void>
  createTerms: (user: ITerms) => Promise<void>
  updateTerms: (user: ITerms, id: string) => Promise<void>
  deleteTerms: (id: string) => Promise<void>
  setOpenModal: (open: boolean) => Promise<void>
  setEditedTerms: (terms: ITermsFetch | null) => Promise<void>
}

export const useTermsStore = create<TermsStore>()(
  devtools(
    immer(set => ({
      isLoadingTerms: {
        get: false,
        add: false,
        update: false,
        delete: false
      },
      resultTerms: {
        get: null,
        add: null,
        update: null,
        delete: null
      },
      terms: [],
      openModal: false,
      editedTerms: null,
      error: '',
      setOpenModal: async open => set({ openModal: open }),
      setEditedTerms: async editTerms => set({ editedTerms: editTerms }),
      getAllTerms: async () => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTerms, get: true } }))
          const res = await getAllTerms()
          set(state => ({
            terms: res.data,
            isLoading: { ...state.isLoadingTerms, get: false },
            result: { ...state.resultTerms, get: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingTerms, get: false },
            result: { ...state.resultTerms, get: 400 }
          }))
        }
      },
      createTerms: async terms => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTerms, add: true } }))
          const res = await createTerms(terms)
          set(state => ({
            ...state,
            terms: [...state.terms, res.data],
            isLoading: { ...state.isLoadingTerms, add: false },
            result: { ...state.resultTerms, add: res.status },
            error: res.error
          }))
          enqueueSnackbar('Terms was created', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingTerms, add: false },
            result: { ...state.resultTerms, add: 400 }
          }))
          enqueueSnackbar('Failed to create terms', { variant: 'error', preventDuplicate: true })
        }
      },
      updateTerms: async (terms, id) => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTerms, edit: true } }))
          const res = await updateTerms(terms, id)
          set(state => ({
            terms: state.terms.map(el => (el.id === id ? res.data : el)),
            isLoading: { ...state.isLoadingTerms, edit: false },
            result: { ...state.resultTerms, edit: res.status },
            error: res.error
          }))
          enqueueSnackbar('Terms was updated', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingTerms, edit: false },
            result: { ...state.resultTerms, edit: 400 }
          }))
          enqueueSnackbar('Failed to update terms', { variant: 'error', preventDuplicate: true })
        }
      },
      deleteTerms: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTerms, delete: true } }))
          const res = await deleteTerms(id)
          set(state => ({
            terms: state.terms.filter(el => el.id !== id),
            isLoading: { ...state.isLoadingTerms, delete: false },
            result: { ...state.resultTerms, delete: res.status },
            error: res.error
          }))
          enqueueSnackbar('Terms was deleted', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingTerms, delete: false },
            result: { ...state.resultTerms, delete: 400 }
          }))
          enqueueSnackbar('Failed to delete terms', { variant: 'error', preventDuplicate: true })
        }
      }
    }))
  )
)
