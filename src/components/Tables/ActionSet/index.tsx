'use client'

import { FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { IconButton, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import SendIcon from '@mui/icons-material/Send'
import DeleteModal from '@/components/Modals/Delete'
import { useStaffStore } from '@/app/staff/store'
import { usePlaceStore } from '@/app/places/store'
import { useTaskStore } from '@/app/tasks/store'
import { useTermsStore } from '@/app/terms/store'

interface IProps {
  id: string
  type: string
  isSend?: boolean
  onEdit: () => void
}

const ActionSet: FC<IProps> = ({ id, type, isSend, onEdit }) => {
  const { t } = useTranslation()
  const { isLoadingStaff, deleteEmployee } = useStaffStore()
  const { isLoadingPlace, deletePlace } = usePlaceStore()
  const { isLoadingTask, deleteTask } = useTaskStore()
  const { isLoadingTerms, deleteTerms } = useTermsStore()

  const [open, setOpen] = useState(false)

  let name
  let isLoadingEdit
  let isLoadingDelete
  let onDelete

  switch (type) {
    case 'staff':
      name = t('staff.table.action_name')
      isLoadingEdit = isLoadingStaff.update
      isLoadingDelete = isLoadingStaff.delete
      onDelete = () => deleteEmployee(id)
      break
    case 'place':
      name = t('place.table.action_name')
      isLoadingEdit = isLoadingPlace.update
      isLoadingDelete = isLoadingPlace.delete
      onDelete = () => deletePlace(id)
      break
    case 'task':
      name = t('task.table.action_name')
      isLoadingEdit = isLoadingTask.update
      isLoadingDelete = isLoadingTask.delete
      onDelete = () => deleteTask(id)
      break
    case 'terms':
      name = t('terms.table.action_name')
      isLoadingEdit = isLoadingTerms.update
      isLoadingDelete = isLoadingTerms.delete
      onDelete = () => deleteTerms(id)
      break
    default:
      name = ''
      isLoadingEdit = false
      isLoadingDelete = false
      onDelete = () => {}
      break
  }

  const handleSubmit = () => {
    onDelete()
    setOpen(false)
  }

  return (
    <div className='table-page__actions'>
      <Tooltip title={`${t('actions.edit')} ${name}`}>
        <IconButton aria-label='edit' onClick={onEdit} loading={isLoadingEdit}>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title={`${t('actions.delete')} ${name}`}>
        <IconButton aria-label='delete' onClick={() => setOpen(true)} loading={isLoadingDelete}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      {isSend ? (
        <Tooltip title={t('actions.invite')}>
          <IconButton aria-label='send'>
            <SendIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <></>
      )}
      <DeleteModal
        open={open}
        handleClose={() => setOpen(false)}
        name={name}
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export default ActionSet
