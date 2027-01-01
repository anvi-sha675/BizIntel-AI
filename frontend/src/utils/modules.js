import { LayoutDashboard, Package, ShoppingCart, Users, Truck, ClipboardList, FileText, Wallet, IdCard, BarChart3, Bot, Bell, Settings } from 'lucide-react'

export const modules = [
  ['/dashboard', 'Overview', LayoutDashboard], ['/inventory', 'Inventory', Package], ['/sales', 'Sales and Orders', ShoppingCart],
  ['/customers', 'Customers', Users, 'Profiles, purchase history, segments and feedback.'],
  ['/suppliers', 'Suppliers', Truck, 'Supplier contacts, catalogues and payments.'],
  ['/purchases', 'Purchases', ClipboardList, 'Purchase orders and goods received.'],
  ['/invoices', 'Invoices', FileText, 'Invoices linked to sales.'],
  ['/expenses', 'Expenses', Wallet, 'Expenses, categories, receivables and cash flow.'],
  ['/employees', 'Employees', IdCard, 'Staff, roles, permissions and branches.'],
  ['/reports', 'Reports and Analytics', BarChart3, 'Sales, product, inventory and profit reports.'],
  ['/assistant', 'AI Assistant', Bot], ['/notifications', 'Notifications', Bell, 'Stock, expiry and payment alerts.'],
  ['/settings', 'Settings', Settings],
]
