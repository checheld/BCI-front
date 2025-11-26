'use client'

import { FC, useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { jwtDecode } from 'jwt-decode'
import { CircularProgress } from '@mui/material'
import MiniDrawer from '../Drawer'
import CompanyModal from '../Modals/CompanyModal'
import { useLoginStore } from '@/app/login/store'
import { socket } from '@/socket'

interface IProps {
  children: React.ReactNode
}

const publicRoutes = ['/login', '/login/verification', '/login/verification/resend', '/signup']

const AuthLayout: FC<IProps> = ({ children }) => {
  const router = useRouter()
  const pathname = usePathname()
  const { isToken, user, isOpenModal, getUser, setIsOpenModal, setIsToken } = useLoginStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user && socket.connected) {
      socket.emit('companyConnection', user!.company.id)
    }
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('bc-token')
      const isPublicRoute = publicRoutes.includes(pathname)

      if (token) {
        setIsToken(true)
        if (isPublicRoute || pathname === '/') router.push('/shifts')
        if (user) {
          if (!user?.company.id) setIsOpenModal(true)
        } else {
          const decoded = jwtDecode(token) as { id: string; email: string }
          getUser(decoded.id)
        }
      } else {
        setIsToken(false)
        if (!isPublicRoute) router.push('/login')
      }
      setIsLoading(false)
    }
  }, [user])

  return isLoading ? (
    <section className='loading-page'>
      <CircularProgress size={100} />
    </section>
  ) : (
    <>
      <MiniDrawer isToken={isToken}>{children}</MiniDrawer>
      <CompanyModal open={isOpenModal} handleClose={() => setIsOpenModal(false)} />
    </>
  )
}

export default AuthLayout
