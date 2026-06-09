import { Routes } from '@angular/router';
import { UsersComponent } from './pages/users/users';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Sidebar } from './layout/sidebar/sidebar';
import { Navbar } from './layout/navbar/navbar';
import { AnalyticsComponent } from './pages/analytics/analytics';
import { Settings } from './pages/settings/settings';
import { Admin } from './pages/admin/admin';
import { Reports } from './pages/reports/reports';
import { Notifications } from './pages/notifications/notifications';
import { Logs } from './pages/logs/logs';
import { Support } from './pages/support/support';

export const routes: Routes = [
  { path: '', component: Admin },
  { path: 'admin', component: Admin },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'users', component: UsersComponent },
  { path: 'sidebar', component: Sidebar },
  { path: 'nav', component: Navbar },
  { path: 'analytics', component: AnalyticsComponent },
  { path: 'settings', component: Settings },
  { path: 'report', component: Reports },
  { path: 'notifications', component: Notifications },
  { path: 'logs', component: Logs },
  { path: 'support', component: Support }
];
