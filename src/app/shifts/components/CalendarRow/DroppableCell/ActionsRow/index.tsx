import { FC, useState } from 'react'
import { getDate, getMonth, getYear, set } from 'date-fns'
import { enqueueSnackbar } from 'notistack'
import { IconButton, Tooltip } from '@mui/material'
import AddIcon from '@mui/icons-material/AddCircleOutlineOutlined'
import ContentPasteIcon from '@mui/icons-material/ContentPaste'
import ShiftModal from '../../../ShiftModal'
import { useShiftStore } from '@/app/shifts/store'
import { IShiftFetch } from '@/common/models/shift'

interface IProps {
  shifts: IShiftFetch[][]
  location: string
}

const ActionsRow: FC<IProps> = ({ shifts, location }) => {
  const { copiedShift, addShift } = useShiftStore()
  const [open, setOpen] = useState(false)

  const handlePaste = () => {
    if (copiedShift) {
      const date = Object.keys(shifts)[0]
      addShift({
        ...copiedShift,
        locationId: location,
        startAt: set(copiedShift.startAt, {
          year: getYear(date),
          month: getMonth(date),
          date: getDate(date)
        }),
        endAt: set(copiedShift.startAt, {
          year: getYear(date),
          month: getMonth(date),
          date: getDate(date)
        })
      })
    } else {
      enqueueSnackbar('There is no copied shift', {
        variant: 'info',
        preventDuplicate: true
      })
    }
  }

  return (
    <>
      <div className='actions-row'>
        <Tooltip title='add new shift'>
          <IconButton onClick={() => setOpen(true)}>
            <AddIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title='paste shift'>
          <IconButton onClick={handlePaste}>
            <ContentPasteIcon />
          </IconButton>
        </Tooltip>
      </div>
      <ShiftModal
        open={open}
        handleClose={() => setOpen(false)}
        location={location}
        date={Object.keys(shifts)[0]}
      />
    </>
  )
}

export default ActionsRow
