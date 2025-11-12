'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import z from 'zod'
import { useTranslation } from 'react-i18next'
import { enqueueSnackbar } from 'notistack'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Paper, TextField } from '@mui/material'
import PasswordInput from '@/components/Inputs/PasswordInput'
import { useLoginStore } from './store'
import { passwordValidationRegex } from '@/common/data/passwordValidation'
import '@/common/i18n/index'

const schema = z.object({
  email: z.string('Please fill in the field').email('Incorrect email'),
  password: z
    .string()
    .nonempty()
    .min(8, { message: 'Password must be at least 8 characters long' })
    .refine(val => passwordValidationRegex.test(val), {
      message:
        'The password must contain at least one number, one uppercase letter and one lowercase letter.'
    })
})

type FormSchema = z.infer<typeof schema>

export default function Login() {
  const router = useRouter()
  const { t } = useTranslation()
  const { isLoading, result, setIsLoading, login, clear } = useLoginStore()

  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('email')
  }, [])

  useEffect(() => {
    if (result.user) {
      if (result.user === 200) router.push('/login/verification')
      setIsLoading(false)
      clear()
    }
  }, [result.user])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    setIsLoading(true)
    login(data)
  }

  return (
    <section className='login'>
      <h1>{t('login.title')}</h1>
      <Paper elevation={3} className='login__container'>
        <FormProvider {...methods}>
          <Controller
            name='email'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('login.placeholder.email')}
                placeholder={t('login.placeholder.email')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
          <Controller
            name='password'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <PasswordInput
                value={value}
                onChange={onChange}
                label={t('login.placeholder.password')}
                error={errors.password?.message}
              />
            )}
          />
          <Button
            variant='contained'
            onClick={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={!isDirty || isSubmitting}
          >
            {t('login.button')}
          </Button>
        </FormProvider>
        <div className='login__container__links'>
          <span>
            {t('login.no_account.text')}&nbsp;
            <Link href='/signup'>{t('login.no_account.link')}</Link>
          </span>
          <span>
            {t('login.new_code.text')}&nbsp;
            <Link href='/resend'>{t('login.new_code.link')}</Link>
          </span>
        </div>
      </Paper>
    </section>
  )
}
