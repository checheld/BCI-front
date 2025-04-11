export type Route = {
  path: string;
  label: string;
};

export const privateRoutes: Route[] = [
  {
    label: 'Staff',
    path: '/staff',
  },
  {
    label: 'Shifts',
    path: '/shifts',
  },
  {
    label: 'Tasks',
    path: '/tasks',
  },
  {
    label: 'Reports',
    path: '/reports',
  },
];
