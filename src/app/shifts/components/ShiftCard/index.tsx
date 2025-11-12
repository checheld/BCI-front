'use client'

import { FC, useEffect, useMemo, useRef } from 'react'
import { format, formatDuration, intervalToDuration } from 'date-fns'
import { useTranslation } from 'react-i18next'
import ShiftCardMenu from './Menu'
import { useShiftStore } from '../../store'
import { IShiftFetch } from '@/common/models/shift'
import './styles.sass'

interface IProps {
  shift: IShiftFetch
}

const ShiftCard: FC<IProps> = ({ shift }) => {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const { copyShift } = useShiftStore()

  useEffect(() => {
    const refCurrent = ref.current! // important for removeEventListener working correctly

    const handleDragStart = (e: Event) => {
      ;(e.target as HTMLInputElement).classList.add('draggable')
      copyShift(shift)
    }
    const handleDragEnd = (e: Event) => (e.target as HTMLInputElement).classList.remove('draggable')

    refCurrent.addEventListener('dragstart', handleDragStart)
    refCurrent.addEventListener('dragend', handleDragEnd)

    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener('dragstart', handleDragStart)
        refCurrent.removeEventListener('dragend', handleDragEnd)
      }
    }
  }, [])

  const difference = useMemo(() => {
    return formatDuration(intervalToDuration({ start: shift.startAt, end: shift.endAt }), {
      format: ['hours', 'minutes']
    })
  }, [shift])

  return (
    <div className='shift-card' draggable='true' ref={ref}>
      <div className='shift-card__container'>
        <b>{t('calendar.table.card.plan')}:</b> {format(shift.startAt, 'HH:mm')} -{' '}
        {format(shift.endAt, 'HH:mm')} PST
        <ShiftCardMenu shift={shift} />
      </div>
      <div> {shift.description}</div>
      <div>
        <b>{t('calendar.table.card.total')}:</b> {difference}
      </div>
    </div>
  )
}

export default ShiftCard
