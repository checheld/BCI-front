import type { Metadata } from 'next'
import { Roboto_Mono } from 'next/font/google'
import { ThemeProvider } from '@mui/material/styles'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import theme from '@/styles/theme'
import AuthLayout from '@/components/AuthLayout'
import '../styles/global.sass'

const roboto = Roboto_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--roboto-font'
})

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`App ${roboto.className} `}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <AuthLayout>{children}</AuthLayout>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
