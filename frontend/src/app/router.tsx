import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import BusinessesPage from '@/pages/businesses/BusinessesPage'
import IncomePage from '@/pages/income/IncomePage'
import ExpensePage from '@/pages/expenses/ExpensePage'
import DashboardPage from '@/pages/dashboard/DashboardPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'income', element: <IncomePage /> },
      { path: 'expenses', element: <ExpensePage /> },
      { path: 'businesses', element: <BusinessesPage /> },
      { path: 'analytics', element: <div>Analytics</div> },
      { path: 'settings', element: <div>Settings</div> },
    ],
  },
])