import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'

// No authentication yet: these routes are open.
export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 md:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1"><Outlet /></main>
      </div>
      <Footer />
    </div>
  )
}
