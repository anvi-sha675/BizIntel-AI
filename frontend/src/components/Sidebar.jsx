import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { modules } from '../utils/modules'

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  return (
    <aside className="md:w-56 md:shrink-0">
      <button className="btn md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Modules</button>
      <nav aria-label="Modules" className={`${open ? 'flex' : 'hidden'} box mt-2 flex-col md:mt-0 md:flex`}>
        {modules.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-2 rounded px-2 py-2 text-sm ${isActive ? 'bg-blue-50 font-semibold text-blue-700' : 'text-gray-600'}`}>
            <Icon size={16} />{label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
