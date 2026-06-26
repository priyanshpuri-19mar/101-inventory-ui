import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { Inventory } from './inventory/inventory';
import { ComingSoon } from './coming-soon/coming-soon';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Dashboard,
        data: { title: 'Inventory Dashboard', subtitle: 'All in one inventory stock analyzer' },
      },
      {
        path: 'inventory',
        component: Inventory,
        data: { title: 'Inventory', subtitle: 'Manage your product stock' },
      },
      {
        path: 'reports',
        component: ComingSoon,
        data: { title: 'Reports', subtitle: 'Reports overview' },
      },
      {
        path: 'analysis',
        component: ComingSoon,
        data: { title: 'Analysis', subtitle: 'Analysis overview' },
      },
    ],
  },
];
