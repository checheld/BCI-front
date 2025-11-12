import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { format } from 'date-fns'
import { enUS, ru } from 'date-fns/locale'
import { TableCell, TableHead, TableRow } from '@mui/material'
import './styles.sass'

interface IProps {
  days: Date[]
}

const CalendarTableHead: FC<IProps> = ({ days }) => {
  const { i18n, t } = useTranslation()

  return (
    <TableHead>
      <TableRow>
        <TableCell align='center'>
          <span className='shift-table-head__date'>{t('calendar.table.columns.place')}</span>
        </TableCell>
        {days.map(day => (
          <TableCell key={day.toString()} align='center'>
            <span className='shift-table-head__day'>
              {format(day, 'EEE', { locale: i18n.language === 'en' ? enUS : ru })}
            </span>
            <span className='shift-table-head__date'>{format(day, 'dd')}</span>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  )
}

export default CalendarTableHead
