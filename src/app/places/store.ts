'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { createPlace } from '@/services/api/place/create'
import { getAllPlaces } from '@/services/api/place/getAll'
import { updatePlace } from '@/services/api/place/update'
import { deletePlace } from '@/services/api/place/delete'
import { IPlace, IPlaceFetch } from '@/common/models/place'

interface PlaceStore {
  isLoadingPlace: {
    get: boolean
    add: boolean
    update: boolean
    delete: boolean
  }
  resultPlace: {
    get: number | null
    add: number | null
    update: number | null
    delete: number | null
  }
  places: IPlaceFetch[]
  editedPlace: IPlaceFetch | null
  openModal: boolean
  error: string
  getAllPlaces: (id: string) => Promise<void>
  createPlace: (place: IPlace) => Promise<void>
  updatePlace: (place: IPlaceFetch, id: string) => Promise<void>
  deletePlace: (id: string) => Promise<void>
  setOpenModal: (open: boolean) => Promise<void>
  setEditedPlace: (place: IPlaceFetch | null) => Promise<void>
}

export const usePlaceStore = create<PlaceStore>()(
  devtools(
    immer(set => ({
      isLoadingPlace: {
        get: false,
        add: false,
        update: false,
        delete: false
      },
      resultPlace: {
        get: null,
        add: null,
        update: null,
        delete: null
      },
      places: [],
      openModal: false,
      editedPlace: null,
      error: '',
      setOpenModal: async open => set({ openModal: open }),
      setEditedPlace: async editPlace => set({ editedPlace: editPlace }),
      getAllPlaces: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingPlace, get: true } }))
          const res = await getAllPlaces(id)
          set(state => ({
            places: res.data,
            isLoading: { ...state.isLoadingPlace, get: false },
            result: { ...state.resultPlace, get: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingPlace, get: false },
            result: { ...state.resultPlace, get: 400 }
          }))
        }
      },
      createPlace: async place => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingPlace, add: true } }))
          const res = await createPlace(place)
          set(state => ({
            ...state,
            places: [...state.places, res.data],
            isLoading: { ...state.isLoadingPlace, add: false },
            result: { ...state.resultPlace, add: res.status, error: res.error }
          }))
          enqueueSnackbar('Place was created', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingPlace, add: false },
            result: { ...state.resultPlace, add: 400 }
          }))
          enqueueSnackbar('Failed to create place', { variant: 'error', preventDuplicate: true })
        }
      },
      updatePlace: async (place, id) => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingPlace, edit: true } }))
          const res = await updatePlace(place, id)
          set(state => ({
            places: state.places.map(el => (el.id === id ? res.data : el)),
            isLoading: { ...state.isLoadingPlace, edit: false },
            result: { ...state.resultPlace, edit: res.status, error: res.error }
          }))
          enqueueSnackbar('Place was updated', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingPlace, edit: false },
            result: { ...state.resultPlace, edit: 400 }
          }))
          enqueueSnackbar('Failed to update place', { variant: 'error', preventDuplicate: true })
        }
      },
      deletePlace: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingPlace, delete: true } }))
          const res = await deletePlace(id)
          set(state => ({
            places: state.places.filter(el => el.id !== id),
            isLoading: { ...state.isLoadingPlace, delete: false },
            result: { ...state.resultPlace, delete: res.status, error: res.error }
          }))
          enqueueSnackbar('Place was deleted', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingPlace, delete: false },
            result: { ...state.resultPlace, delete: 400 }
          }))
          enqueueSnackbar('Failed to delete place', { variant: 'error', preventDuplicate: true })
        }
      }
    }))
  )
)
