import { FC } from 'react'
import { TableCell, TableRow } from '@mui/material'
import ActionSet from '@/components/Tables/ActionSet'
import { ITermsFetch } from '@/common/models/terms'

interface IProps {
  row: ITermsFetch
  handleEdit: (terms: ITermsFetch) => void
}

const TableRowTerms: FC<IProps> = ({ row, handleEdit }) => {
  return (
    <TableRow key={row.id}>
      <TableCell align='center'>{row.title}</TableCell>
      <TableCell align='center'>{row.description}</TableCell>
      <TableCell align='center'>
        <ActionSet id={row.id} type='terms' onEdit={() => handleEdit(row)} />
      </TableCell>
    </TableRow>
  )
}

export default TableRowTerms
