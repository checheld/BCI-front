import { FC } from 'react'
import { TableCell, TableRow } from '@mui/material'
import ActionSet from '@/components/Tables/ActionSet'
import { IPlaceFetch } from '@/common/models/place'

interface IProps {
  row: IPlaceFetch
  handleEdit: (place: IPlaceFetch) => void
}

const TableRowPlace: FC<IProps> = ({ row, handleEdit }) => {
  return (
    <TableRow key={row.id}>
      <TableCell align='center'>{row.name}</TableCell>
      <TableCell align='center'>{row.lt}</TableCell>
      <TableCell align='center'>{row.lg}</TableCell>
      <TableCell align='center'>
        <ActionSet id={row.id} type='place' onEdit={() => handleEdit(row)} />
      </TableCell>
    </TableRow>
  )
}

export default TableRowPlace
