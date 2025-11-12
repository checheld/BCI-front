'use client'

import { FC, useState } from 'react'
import { SnackbarProvider } from 'notistack'
import { CssBaseline, Divider, IconButton } from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { Drawer, DrawerHeader } from './components'
import Header from './components/Header'
import MenuTabs from './components/MenuTabs'
import '@/common/i18n/index'
import './styles.sass'

interface IProps {
  children: React.ReactNode
  isToken: boolean
}

const MiniDrawer: FC<IProps> = ({ children, isToken }) => {
  const [open, setOpen] = useState(false)

  return (
    <SnackbarProvider
      maxSnack={4}
      anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
      autoHideDuration={4000}
    >
      {isToken ? (
        <div className='drawer'>
          <CssBaseline />
          <Header open={open} setOpen={setOpen} isToken={isToken} />
          <Drawer variant='permanent' open={open}>
            <DrawerHeader>
              <IconButton onClick={() => setOpen(false)}>
                <ChevronLeftIcon />
              </IconButton>
            </DrawerHeader>
            <Divider />
            <MenuTabs open={open} />
          </Drawer>
          <main className='drawer__wrapper'>
            <DrawerHeader />
            {children}
          </main>
        </div>
      ) : (
        <main className='drawer__wrapper'>
          <Header open={open} setOpen={setOpen} isToken={isToken} />
          {children}
        </main>
      )}
    </SnackbarProvider>
  )
}

export default MiniDrawer
