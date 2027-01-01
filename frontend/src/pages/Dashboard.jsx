import StatCard from '../components/StatCard'
import EmptyState from '../components/EmptyState'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { products, sales, stockStatus } from '../utils/demoData'

const later = ['Revenue overview', 'Sales activity', 'Customer activity', 'Expense overview', 'Profitability and performance', 'AI business insights']

export default function Dashboard() {
  const low = products.filter((p) => p[3] < 10)
  const total = sales.reduce((sum, s) => sum + Number(s[2].replace(/\D/g, '')), 0)
  return (
    <>
      <PageHeader title="Business overview" text="A summary of your business." demo />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Sales total" value={`₹${total.toLocaleString('en-IN')}`} />
        <StatCard label="Products" value={products.length} />
        <StatCard label="Low or out of stock" value={low.length} />
      </div>
      <h2 className="mb-2 mt-6 font-semibold">Recent transactions</h2>
      <DataTable columns={['Transaction ID', 'Date', 'Total', 'Status']} rows={sales} />
      <h2 className="mb-2 mt-6 font-semibold">Inventory and low-stock alerts</h2>
      <ul className="box text-sm">{low.map(([name, sku, , q]) => <li key={sku}>{name}: {stockStatus(q)} ({q} left)</li>)}</ul>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">{later.map((t) => <EmptyState key={t} title={t} text="Planned section" />)}</div>
    </>
  )
}
