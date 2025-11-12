'use client'

import { useTranslation } from 'react-i18next'
import TableHeader from '@/components/Tables/Header'
import TableLayout from '@/components/Tables/Layout'
import TaskModal from './components/Modal'
import TableRowTask from './components/TableRow'
import { useTaskStore } from './store'
import { ITaskFetch } from '@/common/models/task'

export default function Tasks() {
  const { t } = useTranslation()
  const { tasks, isLoadingTask, openModal, setOpenModal, setEditedTask, getAllTasks } =
    useTaskStore()

  const titles = [
    t('task.table.columns.items'),
    t('task.table.columns.enabled'),
    t('task.table.columns.actions')
  ]

  const handleEdit = (place: ITaskFetch) => {
    setEditedTask(place)
    setOpenModal(true)
  }

  const handleClose = () => {
    setEditedTask(null)
    setOpenModal(false)
  }

  return (
    <>
      <section className='table-page'>
        <TableHeader
          title={t('task.title')}
          buttonText={t('task.add_button')}
          isLoading={isLoadingTask.add}
          handleClick={() => setOpenModal(true)}
        />
        <TableLayout titles={titles}>
          {tasks && tasks.length ? (
            tasks.map(row => <TableRowTask key={row._id} row={row} handleEdit={handleEdit} />)
          ) : (
            <></>
          )}
        </TableLayout>
      </section>
      <TaskModal open={openModal} handleClose={handleClose} />
    </>
  )
}
