import { Link } from 'react-router-dom'
import { Globe, Mail, Share2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-6 text-sm text-gray-600 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} BizIntel AI</p>
        <div className="flex gap-4"><Link to="/about">About</Link><Link to="/dashboard">Dashboard</Link></div>
        <div className="flex gap-3" aria-label="Social links (placeholders)">
          {[Globe, Mail, Share2].map((Icon, i) => <Icon key={i} size={18} />)}
        </div>
      </div>
    </footer>
  )
}
