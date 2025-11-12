'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useSnackbar } from 'notistack'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { Button, Checkbox, FormControlLabel, Paper, TextField } from '@mui/material'
import PhoneNumberInput from '@/components/Inputs/PhoneInput'
import PasswordInput from '@/components/Inputs/PasswordInput'
import { useSignupStore } from './store'
import { passwordValidationRegex } from '@/common/data/passwordValidation'
import '@/common/i18n/index'

const schema = z
  .object({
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
    email: z.string('Please fill in the field').email('Incorrect email'),
    phone: z.string('Please fill in the field').min(8, { message: 'Number is too short' }),
    password: z
      .string()
      .nonempty()
      .min(8, { message: 'Password must be at least 8 characters long' })
      .refine(val => passwordValidationRegex.test(val), {
        message:
          'The password must contain at least one number, one uppercase letter and one lowercase letter.'
      }),
    confirmPassword: z
      .string()
      .nonempty()
      .min(8, { message: 'Password must be at least 8 characters long' })
      .refine(val => passwordValidationRegex.test(val), {
        message:
          'The password must contain at least one number, one uppercase letter and one lowercase letter.'
      })
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: 'custom',
        message: 'The passwords did not match',
        path: ['confirmPassword']
      })
    }
  })

type FormSchema = z.infer<typeof schema>

export default function Signup() {
  const router = useRouter()
  const { t } = useTranslation()
  const { enqueueSnackbar } = useSnackbar()
  const {
    isLoading,
    result,
    isTermsAgreed,
    termsColor,
    error,
    setIsLoading,
    setIsTermsAgreed,
    setTermsColor,
    signup
  } = useSignupStore()

  const methods = useForm<FormSchema>({ resolver: zodResolver(schema) })
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isDirty, isSubmitting, errors }
  } = methods

  useEffect(() => {
    setFocus('firstName')
  }, [])

  useEffect(() => {
    if (result) {
      if (result === 201) {
        enqueueSnackbar('Registration was successful', {
          variant: 'success',
          preventDuplicate: true
        })
        router.push('/login')
      } else {
        enqueueSnackbar(error, { variant: 'error', preventDuplicate: true })
      }
      setIsLoading(false)
    }
  }, [result])

  const onSubmit: SubmitHandler<FormSchema> = data => {
    if (isTermsAgreed) {
      setIsLoading(true)
      signup({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: 'USER'
      })
    } else setTermsColor('error')
  }

  return (
    <section className='login'>
      <h1>{t('signup.title')}</h1>
      <Paper elevation={3} className='login__container'>
        <h2>{t('signup.subtitle')}</h2>
        <FormProvider {...methods}>
          <Controller
            name='firstName'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('signup.placeholder.firstName')}
                placeholder={t('signup.placeholder.firstName')}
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
                label={t('signup.placeholder.lastName')}
                placeholder={t('signup.placeholder.lastName')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            )}
          />
          <Controller
            name='email'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <TextField
                label={t('signup.placeholder.email')}
                placeholder={t('signup.placeholder.email')}
                variant='outlined'
                value={value}
                onChange={onChange}
                error={!!errors.email}
                helperText={errors.email?.message}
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
                label={t('signup.placeholder.number')}
                error={errors.phone?.message}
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
                label={t('signup.placeholder.password')}
                error={errors.password?.message}
              />
            )}
          />
          <Controller
            name='confirmPassword'
            control={control}
            defaultValue=''
            render={({ field: { value, onChange } }) => (
              <PasswordInput
                value={value}
                onChange={onChange}
                label={t('signup.placeholder.confirmPassword')}
                error={errors.confirmPassword?.message}
              />
            )}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={isTermsAgreed}
                onChange={() => setIsTermsAgreed(!isTermsAgreed)}
                name='termsAgreed'
              />
            }
            label={
              <p className={`login__terms ${termsColor}`}>
                {t('signup.checkbox.text')}&nbsp;
                <Link href='/terms' target='_blank'>
                  {t('signup.checkbox.terms')}
                </Link>
                &nbsp;{t('signup.checkbox.and')}&nbsp;
                <Link href='/privacy-policy' target='_blank'>
                  {t('signup.checkbox.privacy')}
                </Link>
              </p>
            }
          />
          <Button
            variant='contained'
            onClick={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={!isDirty || isSubmitting}
          >
            {t('signup.button')}
          </Button>
        </FormProvider>
        <div className='login__container__links'>
          <span>
            {t('signup.have_account.text')}&nbsp;
            <Link href='/login'>{t('signup.have_account.link')}</Link>
          </span>
          <span>
            {t('signup.support.text')}&nbsp;
            <Link href='https://betterclockin.com/support' target='_blank'>
              {t('signup.support.link')}
            </Link>
          </span>
        </div>
      </Paper>
    </section>
  )
}
