import { CircularProgress, TableCell, TableRow } from '@mui/material'

export default function LoadingRow() {
  return (
    <TableRow>
      {Array.from({ length: 8 }).map((_, i) => (
        <TableCell key={i} align='center'>
          <CircularProgress />
        </TableCell>
      ))}
    </TableRow>
  )
}
