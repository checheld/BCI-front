import { FC, useEffect, useRef } from 'react'
import { format, getDate, getMonth, getYear, set } from 'date-fns'
import { TableCell } from '@mui/material'
import ActionsRow from './ActionsRow'
import ShiftCard from '../../ShiftCard'
import { useShiftStore } from '@/app/shifts/store'
import { IShiftFetch } from '@/common/models/shift'
import './styles.sass'

interface IProps {
  shifts: IShiftFetch[][]
  location: string
}

const DroppableCell: FC<IProps> = ({ shifts, location }) => {
  const ref = useRef<HTMLDivElement>(null)
  const { copiedShift, copyShift, updateShift } = useShiftStore()
  const date = Object.keys(shifts)[0]

  useEffect(() => {
    const refCurrent = ref.current! // important for removeEventListener working correctly

    const handleDragOver = (e: Event) => {
      e.preventDefault()
      refCurrent.classList.add('droppable')
    }
    const handleDragLeave = (e: Event) => {
      e.preventDefault()
      refCurrent.classList.remove('droppable')
    }
    const handleDrop = (e: Event) => {
      e.preventDefault()
      refCurrent.classList.remove('droppable')
      const currentDate = format(date, 'yyyy-MM-dd')
      const copiedDate = format(copiedShift!.startAt, 'yyyy-MM-dd')
      if (currentDate !== copiedDate || location !== copiedShift!.locationId) {
        updateShift(
          {
            ...copiedShift!,
            locationId: location,
            startAt: set(copiedShift!.startAt, {
              year: getYear(date),
              month: getMonth(date),
              date: getDate(date)
            }),
            endAt: set(copiedShift!.startAt, {
              year: getYear(date),
              month: getMonth(date),
              date: getDate(date)
            })
          },
          copiedShift!.id
        )
      }
      copyShift(null)
    }

    refCurrent.addEventListener('dragover', handleDragOver)
    refCurrent.addEventListener('dragleave', handleDragLeave)
    refCurrent.addEventListener('drop', handleDrop)

    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener('dragover', handleDragOver)
        refCurrent.removeEventListener('dragleave', handleDragLeave)
        refCurrent.removeEventListener('drop', handleDrop)
      }
    }
  }, [copiedShift])

  return (
    <TableCell align='center' className='calendar-cell' ref={ref}>
      <div className='calendar-row__container'>
        {Object.values(shifts).map(el =>
          el.map(shift => <ShiftCard key={shift.id} shift={shift} />)
        )}
        <ActionsRow shifts={shifts} location={location} />
      </div>
    </TableCell>
  )
}

export default DroppableCell
