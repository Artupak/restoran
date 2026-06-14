import { Navigate } from 'react-router-dom'
import { KioskPage } from '../pages/customer/KioskPage'
import { MenuPage } from '../pages/customer/MenuPage'
import { VoicePage } from '../pages/customer/VoicePage'
import { CartPage } from '../pages/customer/CartPage'
import { OrderPage } from '../pages/customer/OrderPage'
import { ReceiptPage } from '../pages/customer/ReceiptPage'
import { AdminLoginPage } from '../pages/admin/AdminLoginPage'
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage'
import { AdminOrdersPage } from '../pages/admin/AdminOrdersPage'
import { AdminInventoryPage } from '../pages/admin/AdminInventoryPage'
import { AdminReportsPage } from '../pages/admin/AdminReportsPage'
import { KitchenPage } from '../pages/admin/KitchenPage'

export const routes = [
  { path: '/', element: <Navigate to="/kiosk" replace /> },
  { path: '/kiosk', element: <KioskPage /> },
  { path: '/menu', element: <MenuPage /> },
  { path: '/voice', element: <VoicePage /> },
  { path: '/cart', element: <CartPage /> },
  { path: '/order', element: <OrderPage /> },
  { path: '/receipt', element: <ReceiptPage /> },
  { path: '/admin/login', element: <AdminLoginPage /> },
  { path: '/admin/dashboard', element: <AdminDashboardPage /> },
  { path: '/admin/orders', element: <AdminOrdersPage /> },
  { path: '/admin/inventory', element: <AdminInventoryPage /> },
  { path: '/admin/reports', element: <AdminReportsPage /> },
  { path: '/kitchen', element: <KitchenPage /> },
  { path: '*', element: <Navigate to="/kiosk" replace /> },
]

