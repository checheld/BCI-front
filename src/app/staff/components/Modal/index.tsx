import { FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import ModalLayout from '@/components/Modals/ModalLayout'
import PhoneNumberInput from '@/components/Inputs/PhoneInput'
import { useStaffStore } from '../../store'
import { useLoginStore } from '@/app/login/store'

interface IProps {
  open: boolean
  handleClose: () => void
}

const schema = z.object({
  firstName: z
    .string('Please fill in the field')
    .min(2, { message: 'Name is too short' })
    .max(20, 'Name is too long')
    .transform(v => v.toLowerCase()),
  lastName: z
    .string('Please fill in the field')
    .min(2, { message: 'Name is too short' })
    .max(20, 'Name is too long')
    .transform(v => v.toLowerCase()),
  phone: z.string('Please fill in the field').min(8, { message: 'Number is too short' })
})

type FormSchema = z.infer<typeof schema>

const StaffModal: FC<IProps> = ({ open, handleClose }) => {
  const { t } = useTranslation()
  const { user } = useLoginStore()
  const { createEmployee, updateEmployee, editedEmployee } = useStaffStore()
  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('firstName')
  }, [])

  useEffect(() => {
    if (editedEmployee) {
      setValue('firstName', editedEmployee.firstName)
      setValue('lastName', editedEmployee.lastName)
      setValue('phone', editedEmployee.phone)
    } else {
      setValue('firstName', '')
      setValue('lastName', '')
      setValue('phone', '')
    }
  }, [editedEmployee])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    if (editedEmployee) updateEmployee(data, editedEmployee.id)
    else createEmployee({ ...data, photo: '', companyId: user!.company.id })
    handleClose()
  }

  return (
    <ModalLayout
      open={open}
      handleClose={handleClose}
      handleSubmit={handleSubmit(onSubmit)}
      disabled={!isDirty || isSubmitting}
      title={editedEmployee ? t('staff.modals.edit.title') : t('staff.modals.add.title')}
    >
      <FormProvider {...methods}>
        <Controller
          name='firstName'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('staff.modals.fields.first_name')}
              placeholder={t('staff.modals.fields.first_name')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
            />
          )}
        />
        <Controller
          name='lastName'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('staff.modals.fields.last_name')}
              placeholder={t('staff.modals.fields.last_name')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
            />
          )}
        />
        <Controller
          name='phone'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <PhoneNumberInput
              value={value}
              onChange={onChange}
              label={t('staff.modals.fields.phone')}
              error={errors.phone?.message}
            />
          )}
        />
      </FormProvider>
    </ModalLayout>
  )
}

export default StaffModal
