import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Card from '../components/Card'

const features = [['Inventory', 'Track products and stock levels.', '/inventory'], ['Sales', 'Keep a history of transactions.', '/sales'],
  ['Dashboard', 'See key business numbers in one place.', '/dashboard'], ['AI Assistant', 'Ask questions about your business (planned).', '/assistant']]

export default function Home() {
  return (
    <>
      <Hero title="Run your small business with clearer numbers" subtitle="BizIntel AI is a planned business management and decision support platform for small businesses." ctaLabel="View dashboard" ctaTo="/dashboard" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([title, description, to]) => <Card key={to} title={title} description={description} action={<Link className="text-sm text-blue-700" to={to}>Open {title}</Link>} />)}
      </div>
    </>
  )
}
