import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { addDays } from 'date-fns'
import { Button, IconButton } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft'
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight'

interface IProps {
  date: Date
  setDate: (date: Date) => void
}

const CalendarHeader: FC<IProps> = ({ date, setDate }) => {
  const { t } = useTranslation()

  return (
    <div className='table-page__header'>
      <IconButton
        aria-label='left'
        className='table-page__header__icon'
        onClick={() => setDate(addDays(date, -7))}
      >
        <ArrowCircleLeftIcon />
      </IconButton>
      <div className='table-page__header__container'>
        <h1>{t('calendar.title')}</h1>
        <Button variant='outlined' onClick={() => setDate(new Date())}>
          <CalendarMonthIcon />
          {t('calendar.button')}
        </Button>
      </div>
      <IconButton
        aria-label='right'
        className='table-page__header__icon'
        onClick={() => setDate(addDays(date, 7))}
      >
        <ArrowCircleRightIcon />
      </IconButton>
    </div>
  )
}

export default CalendarHeader
