export type Route = {
  path: string;
  label: string;
};

export const privateRoutes: Route[] = [
  {
    label: 'Employees',
    path: '/employees',
  },
  {
    label: 'Shifts',
    path: '/shifts',
  },
  {
    label: 'Manage Clock List',
    path: '/clock-list',
  },
];
