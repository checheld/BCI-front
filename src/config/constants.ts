import type * as React from 'react';
import PeopleIcon from '@mui/icons-material/People';
import PlaceIcon from '@mui/icons-material/Place';
import TimerIcon from '@mui/icons-material/Timer';
import TaskIcon from '@mui/icons-material/Task';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/SettingsOutlined';
import StarIcon from '@mui/icons-material/StarBorderOutlined';
import HelpIcon from '@mui/icons-material/Help';
import GavelIcon from '@mui/icons-material/Gavel';
import { type SvgIconComponent } from '@mui/icons-material';
import WhatsAppIcon from '@/components/icons/whatsapp-icon';

export type Route = {
  path: string;
  label: string;
  icon?: SvgIconComponent | React.ComponentType<React.SVGAttributes<SVGSVGElement>>;
  isModal?: boolean;
  componentName?: 'QuickTipsModal' | 'SettingsModal';
};

export const privateRoutes: Route[] = [
  {
    label: 'Shifts',
    path: '/shifts',
    icon: TimerIcon,
  },
  {
    label: 'Tasks',
    path: '/tasks',
    icon: TaskIcon,
  },
  {
    label: 'Places',
    path: '/places',
    icon: PlaceIcon,
  },
  {
    label: 'Whatsapp Chat',
    path: 'https://web.whatsapp.com/',
    icon: WhatsAppIcon,
  },
  {
    label: 'Staff',
    path: '/staff',
    icon: PeopleIcon,
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: AssessmentIcon,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: SettingsIcon,
    isModal: true,
    componentName: 'SettingsModal',
  },
  {
    label: 'Support',
    path: 'https://betterclockin.com/support',
    icon: StarIcon,
  },
  {
    label: 'Quick Tips',
    path: '/quick-tips',
    icon: HelpIcon,
    isModal: true,
    componentName: 'QuickTipsModal',
  },
  {
    label: 'Staff Terms',
    path: '/staff-terms',
    icon: GavelIcon,
  },
];
