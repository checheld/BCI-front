import { FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import ModalLayout from '@/components/Modals/ModalLayout'
import TimezoneSelect from '@/components/Selects/TimezoneSelect'
import { useLoginStore } from '@/app/login/store'
import getTimezoneInHours from '@/services/utils/getTimezone'

interface IProps {
  open: boolean
  handleClose: () => void
}

const schema = z.object({
  description: z
    .string('Please fill in the field')
    .min(2, { message: 'Description is too short' })
    .max(2000, 'Name is too long'),
  timezone: z.string('Please fill in the field')
})

type FormSchema = z.infer<typeof schema>

const CompanyModal: FC<IProps> = ({ open, handleClose }) => {
  const { t } = useTranslation()
  const { user, addCompany } = useLoginStore()
  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('description')
  }, [])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    addCompany({
      description: data.description,
      timezone: getTimezoneInHours(data.timezone),
      userId: user!.id
    })
    handleClose()
  }

  return (
    <ModalLayout
      open={open}
      handleClose={handleClose}
      handleSubmit={handleSubmit(onSubmit)}
      disabled={!isDirty || isSubmitting}
      title={t('company.modal.title')}
    >
      <FormProvider {...methods}>
        <Controller
          name='description'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('staff.modals.fields.first_name')}
              placeholder={t('staff.modals.fields.first_name')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          )}
        />
        <Controller
          name='timezone'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TimezoneSelect
              value={value}
              setValue={onChange}
              label={t('signup.placeholder.timezone')}
              error={errors.timezone?.message}
            />
          )}
        />
      </FormProvider>
    </ModalLayout>
  )
}

export default CompanyModal
