import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Inventory from './pages/Inventory'
import Sales from './pages/Sales'
import Assistant from './pages/Assistant'
import Settings from './pages/Settings'
import Customers from './pages/Customers'
import Suppliers from './pages/Suppliers'
import Purchases from './pages/Purchases'
import Invoices from './pages/Invoices'
import Expenses from './pages/Expenses'
import Employees from './pages/Employees'
import Reports from './pages/Reports'
import Notifications from './pages/Notifications'
import NotFound from './pages/NotFound'

const publicRoutes = { '/': Home, '/about': About, '/login': Login, '/signup': Signup, '*': NotFound }
const dashboardRoutes = { '/dashboard': Dashboard, '/inventory': Inventory, '/sales': Sales, '/assistant': Assistant, '/settings': Settings,
  '/customers': Customers, '/suppliers': Suppliers, '/purchases': Purchases, '/invoices': Invoices, '/expenses': Expenses, '/employees': Employees, '/reports': Reports, '/notifications': Notifications }

const toRoutes = (map) => Object.entries(map).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>{toRoutes(publicRoutes)}</Route>
      <Route element={<DashboardLayout />}>{toRoutes(dashboardRoutes)}</Route>
    </Routes>
  )
}
