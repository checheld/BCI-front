'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enqueueSnackbar } from 'notistack'
import { getAllTasks } from '@/services/api/task/getAll'
import { createTask } from '@/services/api/task/create'
import { updateTask } from '@/services/api/task/update'
import { deleteTask } from '@/services/api/task/delete'
import { ITask, ITaskFetch } from '@/common/models/task'

interface TaskStore {
  isLoadingTask: {
    get: boolean
    add: boolean
    update: boolean
    delete: boolean
  }
  resultTask: {
    get: number | null
    add: number | null
    update: number | null
    delete: number | null
  }
  tasks: ITaskFetch[]
  editedTask: ITaskFetch | null
  openModal: boolean
  getAllTasks: (companyId: string) => Promise<void>
  createTask: (task: ITask) => Promise<void>
  updateTask: (task: ITaskFetch, id: string) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  setOpenModal: (open: boolean) => Promise<void>
  setEditedTask: (task: ITaskFetch | null) => Promise<void>
}

export const useTaskStore = create<TaskStore>()(
  devtools(
    immer(set => ({
      isLoadingTask: {
        get: false,
        add: false,
        update: false,
        delete: false
      },
      resultTask: {
        get: null,
        add: null,
        update: null,
        delete: null
      },
      tasks: [],
      openModal: false,
      editedTask: null,
      setOpenModal: async open => set({ openModal: open }),
      setEditedTask: async editTask => set({ editedTask: editTask }),
      getAllTasks: async companyId => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTask, get: true } }))
          const tasks = await getAllTasks(companyId)
          set(state => ({
            tasks: tasks,
            isLoading: { ...state.isLoadingTask, get: false },
            result: { ...state.resultTask, get: 200 }
          }))
        } catch (error) {
          console.log('error', error)
          set(state => ({
            isLoading: { ...state.isLoadingTask, get: false },
            result: { ...state.resultTask, get: 400 }
          }))
        }
      },
      createTask: async task => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTask, add: true } }))
          const newTask = await createTask(task)
          set(state => ({
            ...state,
            tasks: [...state.tasks, newTask],
            isLoading: { ...state.isLoadingTask, add: false },
            result: { ...state.resultTask, add: 201 }
          }))
          enqueueSnackbar('Task was created', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          console.log('error', error)
          set(state => ({
            isLoading: { ...state.isLoadingTask, add: false },
            result: { ...state.resultTask, add: 400 }
          }))
          enqueueSnackbar('Failed to create task', { variant: 'error', preventDuplicate: true })
        }
      },
      updateTask: async (task, id) => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTask, edit: true } }))
          const updatedTask = await updateTask(task, id)
          set(state => ({
            tasks: state.tasks.map(el => (el._id === id ? updatedTask : el)),
            isLoading: { ...state.isLoadingTask, edit: false },
            result: { ...state.resultTask, edit: 200 }
          }))
          enqueueSnackbar('Task was updated', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          console.log('error', error)
          set(state => ({
            isLoading: { ...state.isLoadingTask, edit: false },
            result: { ...state.resultTask, edit: 400 }
          }))
          enqueueSnackbar('Failed to update task', { variant: 'error', preventDuplicate: true })
        }
      },
      deleteTask: async id => {
        try {
          set(state => ({ isLoading: { ...state.isLoadingTask, delete: true } }))
          await deleteTask(id)
          set(state => ({
            tasks: state.tasks.filter(el => el._id !== id),
            isLoading: { ...state.isLoadingTask, delete: false },
            result: { ...state.resultTask, delete: 200 }
          }))
          enqueueSnackbar('Task was deleted', { variant: 'success', preventDuplicate: true })
        } catch (error) {
          console.log('error', error)
          set(state => ({
            isLoading: { ...state.isLoadingTask, delete: false },
            result: { ...state.resultTask, delete: 400 }
          }))
          enqueueSnackbar('Failed to delete task', { variant: 'error', preventDuplicate: true })
        }
      }
    }))
  )
)
