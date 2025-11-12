import { FC } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useTranslation } from 'react-i18next'
import { Button, IconButton, Toolbar } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import LanguageSelect from '@/components/Selects/LanguageSelect'
import { AppBar } from '../index'
import { useLoginStore } from '@/app/login/store'

interface IProps {
  open: boolean
  setOpen: (open: boolean) => void
  isToken: boolean
}

const Header: FC<IProps> = ({ open, setOpen, isToken }) => {
  const router = useRouter()
  const { t } = useTranslation()
  const { logout } = useLoginStore()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <AppBar position='fixed' open={open}>
      <Toolbar className='drawer__toolbar'>
        {isToken ? (
          <IconButton
            color='inherit'
            aria-label='open drawer'
            onClick={() => setOpen(true)}
            edge='start'
            className={`drawer__toolbar__menu ${open && 'hidden'}`}
          >
            <MenuIcon />
          </IconButton>
        ) : (
          <div></div>
        )}
        <div className='drawer__logo'>
          <Image src='/logo.svg' width={40} height={40} alt='logo' />
          <span>{t('drawer.title')}</span>
        </div>
        <div className='drawer__container'>
          <LanguageSelect />
          {isToken ? (
            <Button variant='outlined' onClick={handleLogout}>
              {t('drawer.button')}
            </Button>
          ) : (
            <></>
          )}
        </div>
      </Toolbar>
    </AppBar>
  )
}

export default Header
