import PeopleIcon from '@mui/icons-material/People';
import PlaceIcon from '@mui/icons-material/Place';
import TimerIcon from '@mui/icons-material/Timer';
import TaskIcon from '@mui/icons-material/Task';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { type SvgIconComponent } from '@mui/icons-material';

export type Route = {
  path: string;
  label: string;
  icon?: SvgIconComponent;
};

export const privateRoutes: Route[] = [
  {
    label: 'Staff',
    path: '/staff',
    icon: PeopleIcon,
  },
  {
    label: 'Places',
    path: '/places',
    icon: PlaceIcon,
  },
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
    label: 'Reports',
    path: '/reports',
    icon: AssessmentIcon,
  },
];
