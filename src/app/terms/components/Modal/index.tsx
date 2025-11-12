import { FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import ModalLayout from '@/components/Modals/ModalLayout'
import { useTermsStore } from '../../store'
import { useLoginStore } from '@/app/login/store'
import { ITermsFetch } from '@/common/models/terms'

interface IProps {
  open: boolean
  handleClose: () => void
}

const schema = z.object({
  title: z
    .string('Please fill in the field')
    .min(2, { message: 'Title is too short' })
    .max(20, 'Title is too long')
    .transform(v => v.toLowerCase()),
  description: z
    .string('Please fill in the field')
    .min(2, { message: 'Description is too short' })
    .max(400, 'Description is too long')
})

type FormSchema = z.infer<typeof schema>

const TermsModal: FC<IProps> = ({ open, handleClose }) => {
  const { t } = useTranslation()
  const { user } = useLoginStore()
  const { createTerms, updateTerms, editedTerms } = useTermsStore()

  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('title')
  }, [])

  useEffect(() => {
    if (editedTerms) {
      setValue('title', editedTerms.title)
      setValue('description', editedTerms.description)
    } else {
      setValue('title', '')
      setValue('description', '')
    }
  }, [editedTerms])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    if (editedTerms) {
      updateTerms(
        {
          ...data,
          companyId: user!.company.id
        } as ITermsFetch,
        editedTerms.id
      )
    } else {
      createTerms({
        ...data,
        companyId: user!.company.id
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
      title={editedTerms ? t('terms.modals.edit.title') : t('terms.modals.add.title')}
      width={700}
    >
      <FormProvider {...methods}>
        <Controller
          name='title'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('terms.modals.fields.title')}
              placeholder={t('terms.modals.fields.title')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
          )}
        />
        <Controller
          name='description'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('terms.modals.fields.description')}
              placeholder={t('terms.modals.fields.description')}
              variant='outlined'
              multiline
              rows={4}
              value={value}
              onChange={onChange}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          )}
        />
      </FormProvider>
    </ModalLayout>
  )
}

export default TermsModal
