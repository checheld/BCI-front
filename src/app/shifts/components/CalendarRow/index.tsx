import { FC } from 'react'
import { TableCell, TableRow } from '@mui/material'
import DroppableCell from './DroppableCell'
import { ICalendarShiftFetch } from '@/common/models/shift'
import './styles.sass'

interface IProps {
  row: ICalendarShiftFetch
}

const CalendarRow: FC<IProps> = ({ row }) => {
  return (
    <TableRow>
      <TableCell align='center'>
        <div className='calendar-row__location'>
          <div className='calendar-row__location__name'>{row.name}</div>
          <div className='calendar-row__location__total'>{row.totalHours}</div>
        </div>
      </TableCell>
      {row.shifts.map(shifts => (
        <DroppableCell key={Object.keys(shifts)[0]} shifts={shifts} location={row.id} />
      ))}
    </TableRow>
  )
}

export default CalendarRow
