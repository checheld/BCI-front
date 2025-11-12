import { FC } from 'react'
import { TableCell, TableRow } from '@mui/material'
import ActionSet from '@/components/Tables/ActionSet'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import { ITaskFetch } from '@/common/models/task'

interface IProps {
  row: ITaskFetch
  handleEdit: (place: ITaskFetch) => void
}

const TableRowTask: FC<IProps> = ({ row, handleEdit }) => {
  return (
    <TableRow key={row._id}>
      <TableCell align='center'>
        {row.items.map((el, i) => (
          <div key={i}>{el.label}</div>
        ))}
      </TableCell>
      <TableCell align='center'>
        {row.enabled ? (
          <CheckCircleIcon className='table-page__icon green' />
        ) : (
          <RemoveCircleIcon className='table-page__icon red' />
        )}
      </TableCell>
      <TableCell align='center'>
        <ActionSet id={row._id} type='task' onEdit={() => handleEdit(row)} />
      </TableCell>
    </TableRow>
  )
}

export default TableRowTask
