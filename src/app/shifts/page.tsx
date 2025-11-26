'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { startOfDay, startOfWeek, formatISO } from 'date-fns'
import { Paper, Table, TableBody, TableContainer } from '@mui/material'
import CalendarHeader from './components/CalendarHeader'
import CalendarTableHead from './components/CalendarTableHead'
import CalendarRow from './components/CalendarRow'
import LoadingRow from './components/LoadingRow'
import handleGenerateWeek from '@/services/utils/generateWeek'
import { useShiftStore } from './store'
import { useLoginStore } from '../login/store'
import { useStaffStore } from '../staff/store'
import { socket } from '../../socket'
import './styles.sass'

export default function Shifts() {
  const { user } = useLoginStore()
  const { shifts, result, getCalendar, setShifts } = useShiftStore()
  const { getAllEmployees } = useStaffStore()

  const [currentDate, setCurrentDate] = useState(startOfDay(new Date()))
  const [weekDays, setWeekDays] = useState<Date[]>([])

  const intervalIdRef = useRef<NodeJS.Timeout | null>(null)
  const weekStart = useMemo(() => {
    return formatISO(startOfWeek(currentDate, { weekStartsOn: 2 }))
  }, [currentDate])

  useEffect(() => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current)
      intervalIdRef.current = null
    }
    if (user) {
      getCalendar(weekStart)
      getAllEmployees(user.company.id)
      if (socket.connected) {
        intervalIdRef.current = setInterval(() => {
          socket.emit('getCalendar', {
            starWeek: weekStart,
            userId: user.id
          })
          socket.on('getCalendar', value => setShifts(value))
        }, 120000)
      }
    }
  }, [user, currentDate])

  useEffect(() => {
    if (result.add === 201 || result.update === 200 || result.delete === 200) {
      getCalendar(weekStart)
    }
  }, [result])

  useEffect(() => {
    const dates = handleGenerateWeek(currentDate)
    setWeekDays(dates)
  }, [currentDate])

  return (
    <section className='table-page shift'>
      <CalendarHeader date={currentDate} setDate={setCurrentDate} />
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <CalendarTableHead days={weekDays} />
          <TableBody>
            {shifts ? (
              shifts.map(shift => <CalendarRow key={shift.id} row={shift} />)
            ) : (
              <LoadingRow />
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </section>
  )
}
