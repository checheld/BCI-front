'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { createEmployee } from '@/services/api/employee/create'
import { getAllEmployees } from '@/services/api/employee/getAll'
import { updateEmployee } from '@/services/api/employee/update'
import { deleteEmployee } from '@/services/api/employee/delete'
import { IEmployee, IEmployeeEdit, IEmployeeFetch } from '@/common/models/employee'

interface StaffStore {
  isLoadingStaff: {
    get: boolean
    add: boolean
    update: boolean
    delete: boolean
  }
  resultStaff: {
    get: number | null
    add: number | null
    update: number | null
    delete: number | null
  }
  employees: IEmployeeFetch[]
  editedEmployee: IEmployeeFetch | null
  openModal: boolean
  error: string
  getAllEmployees: (id: string) => Promise<void>
  createEmployee: (user: IEmployee) => Promise<void>
  updateEmployee: (user: IEmployeeEdit, id: string) => Promise<void>
  deleteEmployee: (id: string) => Promise<void>
  setOpenModal: (open: boolean) => Promise<void>
  setEditedEmployee: (employee: IEmployeeFetch | null) => Promise<void>
}

export const useStaffStore = create<StaffStore>()(
  devtools(
    immer(set => ({
      isLoadingStaff: {
        get: false,
        add: false,
        update: false,
        delete: false
      },
      resultStaff: {
        get: null,
        add: null,
        update: null,
        delete: null
      },
      employees: [],
      openModal: false,
      editedEmployee: null,
      error: '',
      setOpenModal: async open => set({ openModal: open }),
      setEditedEmployee: async editEmployee => set({ editedEmployee: editEmployee }),
      getAllEmployees: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingStaff, get: true } }))
          const res = await getAllEmployees(id)
          set(state => ({
            employees: res.data,
            isLoading: { ...state.isLoadingStaff, get: false },
            result: { ...state.resultStaff, get: res.status },
            error: res.error
          }))
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingStaff, get: false },
            result: { ...state.resultStaff, get: 400 }
          }))
        }
      },
      createEmployee: async emloyee => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingStaff, add: true } }))
          const res = await createEmployee(emloyee)
          set(state => ({
            ...state,
            employees: [...state.employees, res.data],
            isLoading: { ...state.isLoadingStaff, add: false },
            result: { ...state.resultStaff, add: res.status },
            error: res.error
          }))
          enqueueSnackbar('Employee was created', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingStaff, add: false },
            result: { ...state.resultStaff, add: 400 }
          }))
          enqueueSnackbar('Failed to create employee', { variant: 'error', preventDuplicate: true })
        }
      },
      updateEmployee: async (employee, id) => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingStaff, edit: true } }))
          const res = await updateEmployee(employee, id)
          set(state => ({
            employees: state.employees.map(el => (el.id === id ? res.data : el)),
            isLoading: { ...state.isLoadingStaff, edit: false },
            result: { ...state.resultStaff, edit: res.status },
            error: res.error
          }))
          enqueueSnackbar('Employee was updated', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingStaff, edit: false },
            result: { ...state.resultStaff, edit: 400 }
          }))
          enqueueSnackbar('Failed to update employee', { variant: 'error', preventDuplicate: true })
        }
      },
      deleteEmployee: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingStaff, delete: true } }))
          const res = await deleteEmployee(id)
          set(state => ({
            employees: state.employees.filter(el => el.id !== id),
            isLoading: { ...state.isLoadingStaff, delete: false },
            result: { ...state.resultStaff, delete: res.status },
            error: res.error
          }))
          enqueueSnackbar('Employee was deleted', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          set(state => ({
            isLoading: { ...state.isLoadingStaff, delete: false },
            result: { ...state.resultStaff, delete: 400 }
          }))
          enqueueSnackbar('Failed to delete employee', { variant: 'error', preventDuplicate: true })
        }
      }
    }))
  )
)
