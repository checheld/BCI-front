import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar'
import MuiDrawer from '@mui/material/Drawer'
import { styled, Theme, CSSObject } from '@mui/material/styles'
import PeopleIcon from '@mui/icons-material/People'
import PlaceIcon from '@mui/icons-material/Place'
import TimerIcon from '@mui/icons-material/Timer'
import TaskIcon from '@mui/icons-material/Task'
import AssessmentIcon from '@mui/icons-material/Assessment'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'
import StarIcon from '@mui/icons-material/StarBorderOutlined'
import HelpIcon from '@mui/icons-material/Help'
import GavelIcon from '@mui/icons-material/Gavel'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'

const drawerWidth = 240

const links = [
  {
    label: 'drawer.links.shifts',
    path: '/shifts',
    icon: <TimerIcon />
  },
  {
    label: 'drawer.links.tasks',
    path: '/tasks',
    icon: <TaskIcon />
  },
  {
    label: 'drawer.links.places',
    path: '/places',
    icon: <PlaceIcon />
  },
  {
    label: 'drawer.links.whatsapp_chat',
    path: 'https://web.whatsapp.com/',
    icon: <WhatsAppIcon />
  },
  {
    label: 'drawer.links.staff',
    path: '/staff',
    icon: <PeopleIcon />
  },
  {
    label: 'drawer.links.reports',
    path: '/reports',
    icon: <AssessmentIcon />
  },
  {
    label: 'drawer.links.settings',
    path: '/settings',
    icon: <SettingsIcon />,
    isModal: true,
    componentName: 'SettingsModal'
  },
  {
    label: 'drawer.links.support',
    path: 'https://betterclockin.com/support',
    icon: <StarIcon />
  },
  {
    label: 'drawer.links.quick_tips',
    path: '/quick-tips',
    icon: <HelpIcon />,
    isModal: true,
    componentName: 'QuickTipsModal'
  },
  {
    label: 'drawer.links.staff_terms',
    path: '/terms',
    icon: <GavelIcon />
  }
]

interface AppBarProps extends MuiAppBarProps {
  open?: boolean
}

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: 'hidden'
})

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
})

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar
}))

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: prop => prop !== 'open'
})<AppBarProps>(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen
        })
      }
    }
  ]
}))

const Drawer = styled(MuiDrawer, { shouldForwardProp: prop => prop !== 'open' })(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        '& .MuiDrawer-paper': openedMixin(theme)
      }
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        '& .MuiDrawer-paper': closedMixin(theme)
      }
    }
  ]
}))

export { links, DrawerHeader, AppBar, Drawer }
