import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, CircleUser } from 'lucide-react'

const main = [['/', 'Home'], ['/about', 'About'], ['/dashboard', 'Dashboard'], ['/login', 'Login']]
const more = [['/assistant', 'AI Assistant'], ['/signup', 'Sign up']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const link = ([to, label], extra = '') => (
    <NavLink key={to} to={to} onClick={() => setOpen(false)}
      className={({ isActive }) => `${extra} py-2 ${isActive ? 'font-semibold text-blue-700' : 'text-gray-600'}`}>{label}</NavLink>
  )
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold">BizIntel AI</Link>
        <div className="hidden gap-6 md:flex">{main.map((l) => link(l))}</div>
        <div className="flex gap-3">
          <Link to="/settings" aria-label="Profile"><CircleUser /></Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto flex max-w-6xl flex-col px-4 pb-3">
          {main.map((l) => link(l, 'md:hidden'))}
          {more.map((l) => link(l))}
        </div>
      )}
    </header>
  )
}
