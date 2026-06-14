import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import BusinessesPage from '@/pages/businesses/BusinessesPage'
import IncomePage from '@/pages/income/IncomePage'
import ExpensePage from '@/pages/expenses/ExpensePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <div>Dashboard</div> },
      { path: 'dashboard', element: <div>Dashboard</div> },
      { path: 'income', element: <IncomePage /> },
      { path: 'expenses', element: <ExpensePage /> },
      { path: 'businesses', element: <BusinessesPage /> },
      { path: 'analytics', element: <div>Analytics</div> },
      { path: 'settings', element: <div>Settings</div> },
    ],
  },
])