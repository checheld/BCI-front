'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { Button, Paper, TextField } from '@mui/material'
import { useLoginStore } from '../store'
import '@/common/i18n/index'

export default function Verify() {
  const router = useRouter()
  const { t } = useTranslation()
  const {
    value,
    email,
    isLoading,
    isResend,
    result,
    setValue,
    setIsLoading,
    setIsResend,
    onVerify,
    onResend,
    clear
  } = useLoginStore()

  useEffect(() => {
    if (!isResend) setTimeout(() => setIsResend(true), 120000)
  }, [isResend])

  useEffect(() => {
    if (result.resend) {
      if (result.resend === 200) router.push('/login/verification')
    }
  }, [result.resend])

  useEffect(() => {
    if (result.verify) {
      if (result.verify === 201) router.push('/shifts')
      setIsLoading(false)
      clear()
    }
  }, [result.verify])

  useEffect(() => {
    if (!email) router.push('/login')
  }, [email])

  const handleSubmit = () => {
    setIsLoading(true)
    onVerify({ email, code: Number(value) })
  }

  return (
    <section className='login'>
      <h1>{t('verify.title')}</h1>
      <Paper elevation={3} className='login__container'>
        {isResend ? (
          <Button variant='contained' onClick={() => onResend(email)} loading={isLoading}>
            {t('verify.resend')}
          </Button>
        ) : (
          <>
            <TextField
              type='number'
              label={t('verify.placeholder')}
              placeholder={t('verify.placeholder')}
              value={value}
              onChange={event => setValue(event.target.value)}
              variant='outlined'
            />
            <Button
              variant='contained'
              onClick={handleSubmit}
              loading={isLoading}
              disabled={!value}
            >
              {t('verify.button')}
            </Button>
          </>
        )}
        <div className='login__container__links'>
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
