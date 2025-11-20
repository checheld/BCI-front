import { FC, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import GoogleMap from '../GoogleMap'
import ModalLayout from '@/components/Modals/ModalLayout'
import TimezoneSelect from '@/components/Selects/TimezoneSelect'
import { usePlaceStore } from '../../store'
import { useLoginStore } from '@/app/login/store'
import delDuplicateFields from '@/services/utils/delDuplicateFields'

interface IProps {
  open: boolean
  handleClose: () => void
}

const schema = z.object({
  name: z
    .string('Please fill in the field')
    .min(2, { message: 'Name is too short' })
    .max(20, 'Name is too long')
    .transform(v => v.toLowerCase()),
  timezone: z.string('Please fill in the field')
})

type FormSchema = z.infer<typeof schema>
const DEFAULT_CENTER = { lt: 38, lg: -98 }

const PlaceModal: FC<IProps> = ({ open, handleClose }) => {
  const { t } = useTranslation()
  const { user } = useLoginStore()
  const { createPlace, updatePlace, editedPlace } = usePlaceStore()
  const [center, setCenter] = useState<{ lt: number; lg: number }>(DEFAULT_CENTER)

  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('name')
  }, [])

  useEffect(() => {
    if (editedPlace) {
      setValue('name', editedPlace.name)
      setValue('timezone', editedPlace.timezone)
      setCenter({ lt: Number(editedPlace.lt), lg: Number(editedPlace.lg) })
    } else {
      setValue('name', '')
      setValue('timezone', '')
      setCenter(DEFAULT_CENTER)
    }
  }, [editedPlace])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    if (editedPlace) {
      const fullData = {
        ...data,
        lt: String(center.lt),
        lg: String(center.lg)
      }
      const updatedPlace = delDuplicateFields(fullData, editedPlace)
      updatePlace(
        {
          ...updatedPlace,
          companyId: user!.company.id
        },
        editedPlace.id
      )
    } else {
      createPlace({
        ...data,
        lt: String(center.lt),
        lg: String(center.lg),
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
      disabled={
        !isDirty ||
        isSubmitting ||
        (center.lt === DEFAULT_CENTER.lt && center.lg === DEFAULT_CENTER.lg)
      }
      title={editedPlace ? t('place.modals.edit.title') : t('place.modals.add.title')}
      width={700}
    >
      <FormProvider {...methods}>
        <Controller
          name='name'
          control={control}
          defaultValue=''
          render={({ field: { value, onChange } }) => (
            <TextField
              label={t('place.modals.fields.name')}
              placeholder={t('place.modals.fields.name')}
              variant='outlined'
              value={value}
              onChange={onChange}
              error={!!errors.name}
              helperText={errors.name?.message}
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
              label={t('place.modals.fields.timezone')}
              error={errors.timezone?.message}
            />
          )}
        />
      </FormProvider>
      <GoogleMap
        lat={center.lt}
        lng={center.lg}
        setCenter={center => setCenter({ lt: center.lat, lg: center.lng })}
        isEdit={!!editedPlace}
      />
    </ModalLayout>
  )
}

export default PlaceModal
