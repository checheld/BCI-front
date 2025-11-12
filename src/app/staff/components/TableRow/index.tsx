import { FC } from 'react'
import { TableCell, TableRow } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import ActionSet from '@/components/Tables/ActionSet'
import { IEmployeeFetch } from '@/common/models/employee'

interface IProps {
  row: IEmployeeFetch
  handleEdit: (employee: IEmployeeFetch) => void
}

const TableRowStaff: FC<IProps> = ({ row, handleEdit }) => {
  return (
    <TableRow key={row.id}>
      <TableCell align='center'>{row.firstName}</TableCell>
      <TableCell align='center'>{row.lastName}</TableCell>
      <TableCell align='center'>{row.phone}</TableCell>
      <TableCell align='center'>
        {row.terms ? (
          <CheckCircleIcon className='table-page__icon green' />
        ) : (
          <RemoveCircleIcon className='table-page__icon red' />
        )}
      </TableCell>
      <TableCell align='center'>
        <ActionSet id={row.id} type='staff' isSend onEdit={() => handleEdit(row)} />
      </TableCell>
    </TableRow>
  )
}

export default TableRowStaff
