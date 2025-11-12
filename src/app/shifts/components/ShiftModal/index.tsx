import { FC, useEffect } from 'react'
import { parseISO } from 'date-fns'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import ModalLayout from '@/components/Modals/ModalLayout'
import TimePicker from '@/components/Selects/Timepicker'
import SelectById from '@/components/Selects/SelectById'
import { useShiftStore } from '../../store'
import { useStaffStore } from '@/app/staff/store'
import { useLoginStore } from '@/app/login/store'
import { IShiftFetch } from '@/common/models/shift'

interface IProps {
  open: boolean
  handleClose: () => void
  location?: string
  date: string
  editedShift?: IShiftFetch
}

const schema = z
  .object({
    employerId: z.string().min(1, { message: 'Please fill in the field' }),
    description: z
      .string('Please fill in the field')
      .min(2, { message: 'Name is too short' })
      .max(200, 'Name is too long'),
    startAt: z.date('Please fill in the field'),
    endAt: z.date('Please fill in the field')
  })
  .superRefine(({ startAt, endAt }, context) => {
    if (startAt > endAt) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Start date cannot be after end date',
        path: ['startAt']
      })
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'End date cannot be before start date',
        path: ['endAt']
      })
    }
  })

type FormSchema = z.infer<typeof schema>

const ShiftModal: FC<IProps> = ({ open, handleClose, location, date, editedShift }) => {
  const { t } = useTranslation()
  const { user } = useLoginStore()
  const { addShift, updateShift } = useShiftStore()
  const { employees } = useStaffStore()
  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('description')
  }, [])

  useEffect(() => {
    if (editedShift) {
      setValue('employerId', editedShift.employerId)
      setValue('description', editedShift.description)
      setValue('startAt', parseISO(editedShift.startAt as string))
      setValue('endAt', parseISO(editedShift.endAt as string))
    } else {
      setValue('employerId', '')
      setValue('description', '')
      setValue('startAt', new Date())
      setValue('endAt', new Date())
    }
  }, [editedShift])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    if (editedShift) {
      updateShift(
        {
          ...data,
          startAt: data.startAt,
          endAt: data.endAt,
          status: editedShift.status,
          companyId: editedShift.companyId,
          locationId: editedShift.locationId,
          checkIn: editedShift.checkIn,
          checkOut: editedShift.checkOut
        },
        editedShift.id
      )
    } else {
      addShift({
        ...data,
        status: 'PENDING',
        companyId: user!.company.id,
        locationId: location!,
        checkIn: [],
        checkOut: []
      })
    }
    handleClose()
  }

  return (
    <ModalLayout
      open={open}
      handleClose={handleClose}
      handleSubmit={handleSubmit(onSubmit)}
      disabled={!isDirty || isSubmitting}
      title={editedShift ? t('calendar.modals.edit.title') : t('calendar.modals.add.title')}
    >
      <FormProvider {...methods}>
        <Controller
          name='employerId'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <SelectById
              value={value}
              setValue={onChange}
              label={t('calendar.modals.add.fields.employerId')}
              array={employees}
              error={errors.employerId?.message}
            />
          )}
        />
        <Controller
          name='description'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('calendar.modals.add.fields.description')}
              placeholder={t('calendar.modals.add.fields.description')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.description}
              helperText={errors.description?.message}
              multiline
              maxRows={4}
            />
          )}
        />
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <div className='modal__on-one-row'>
            <Controller
              name='startAt'
              control={control}
              render={({ field: { value, onChange } }) => (
                <TimePicker
                  label={t('calendar.modals.add.fields.start_at')}
                  value={value}
                  setValue={onChange}
                  defaultDate={date}
                  error={errors.startAt?.message}
                />
              )}
            />
            <Controller
              name='endAt'
              control={control}
              render={({ field: { value, onChange } }) => (
                <TimePicker
                  label={t('calendar.modals.add.fields.end_at')}
                  value={value}
                  setValue={onChange}
                  defaultDate={date}
                  error={errors.endAt?.message}
                />
              )}
            />
          </div>
        </LocalizationProvider>
      </FormProvider>
    </ModalLayout>
  )
}

export default ShiftModal
