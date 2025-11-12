import { FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { FormControlLabel, Switch, TextField } from '@mui/material'
import ChecklistItems from './ChecklistItems'
import SelectById from '@/components/Selects/SelectById'
import ModalLayout from '@/components/Modals/ModalLayout'
import { useTaskStore } from '../../store'
import { useShiftStore } from '@/app/shifts/store'
import { useLoginStore } from '@/app/login/store'

interface IProps {
  open: boolean
  handleClose: () => void
}

const schema = z.object({
  shift_id: z.string('Please select the shift'),
  header: z
    .string('Please fill in the field')
    .min(2, { message: 'Header is too short' })
    .max(50, 'Header is too long')
    .transform(v => v.toLowerCase()),
  body: z
    .string('Please fill in the field')
    .min(2, { message: 'Body is too short' })
    .max(50, 'Body is too long')
    .transform(v => v.toLowerCase()),
  footer: z
    .string()
    .transform(v => v.toLowerCase())
    .optional(),
  button: z
    .string()
    .transform(v => v.toLowerCase())
    .optional(),
  sections: z
    .string()
    .transform(v => v.toLowerCase())
    .optional(),
  items: z
    .array(
      z.object({
        id: z.string().optional(),
        label: z.string().min(2, { message: 'Item is too short' }).max(50, 'Item is too long')
      })
    )
    .nonempty('Please add the items'),
  enabled: z.boolean()
})

type FormSchema = z.infer<typeof schema>

const TaskModal: FC<IProps> = ({ open, handleClose }) => {
  const { t } = useTranslation()
  // const { companyId } = useLoginStore()
  const { editedTask, createTask, updateTask } = useTaskStore()
  const { shifts } = useShiftStore()
  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('shift_id')
  }, [])

  useEffect(() => {
    if (editedTask) {
      setValue('shift_id', editedTask.shift_id)
      setValue('header', editedTask.header)
      setValue('body', editedTask.body)
      setValue('footer', editedTask.footer)
      setValue('button', editedTask.button)
      setValue('sections', editedTask.sections)
      setValue('items', editedTask.items)
      setValue('enabled', editedTask.enabled)
    } else {
      setValue('shift_id', '')
      setValue('header', '')
      setValue('body', '')
      setValue('footer', '')
      setValue('button', '')
      setValue('sections', '')
      setValue('items', [])
      setValue('enabled', false)
    }
  }, [editedTask])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    // if (editedTask) {
    //   updateTask({ ...data, _id: editedTask._id, company_id: companyId }, editedTask._id)
    // } else createTask({ ...data, company_id: companyId })
    handleClose()
  }

  return (
    <ModalLayout
      open={open}
      handleClose={handleClose}
      handleSubmit={handleSubmit(onSubmit)}
      disabled={!isDirty || isSubmitting}
      title={editedTask ? t('task.modals.edit.title') : t('task.modals.add.title')}
      width={700}
    >
      <FormProvider {...methods}>
        <div className='modal__on-one-row'>
          {/* <Controller
            name='shift_id'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <SelectById
                value={value}
                setValue={onChange}
                label={t('task.modals.fields.shift')}
                array={shifts}
                isShift
              />
            )}
          /> */}
          <Controller
            name='header'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('task.modals.fields.header')}
                placeholder={t('task.modals.fields.header')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.header}
                helperText={errors.header?.message}
              />
            )}
          />
        </div>
        <div className='modal__on-one-row'>
          <Controller
            name='body'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('task.modals.fields.body')}
                placeholder={t('task.modals.fields.body')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.body}
                helperText={errors.body?.message}
              />
            )}
          />
          <Controller
            name='footer'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('task.modals.fields.footer')}
                placeholder={t('task.modals.fields.footer')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.footer}
                helperText={errors.footer?.message}
              />
            )}
          />
        </div>
        <div className='modal__on-one-row'>
          <Controller
            name='button'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('task.modals.fields.button')}
                placeholder={t('task.modals.fields.button')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.button}
                helperText={errors.button?.message}
              />
            )}
          />
          <Controller
            name='sections'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('task.modals.fields.sections')}
                placeholder={t('task.modals.fields.sections')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.sections}
                helperText={errors.sections?.message}
              />
            )}
          />
        </div>
        <Controller
          name='items'
          control={control}
          defaultValue={[]}
          render={({ field: { value, onChange } }) => (
            <ChecklistItems
              value={value}
              onChange={onChange}
              error={!!errors.items}
              helperText={errors.items?.message}
            />
          )}
        />
        <Controller
          name='enabled'
          control={control}
          defaultValue={false}
          render={({ field: { value, onChange } }) => (
            <FormControlLabel
              control={<Switch checked={value} onChange={onChange} />}
              label={t('task.modals.fields.enabled')}
            />
          )}
        />
      </FormProvider>
    </ModalLayout>
  )
}

export default TaskModal
