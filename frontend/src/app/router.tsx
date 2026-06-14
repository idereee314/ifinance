import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import ProtectedRoute from '@/components/layout/ProtectedRoute'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import BusinessesPage from '@/pages/businesses/BusinessesPage'
import CategoriesPage from '@/pages/categories/CategoriesPage'
import IncomePage from '@/pages/income/IncomePage'
import ExpensePage from '@/pages/expenses/ExpensePage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'income', element: <IncomePage /> },
      { path: 'expenses', element: <ExpensePage /> },
      { path: 'businesses', element: <BusinessesPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'analytics', element: <div>Analytics</div> },
      { path: 'settings', element: <div>Settings</div> },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])