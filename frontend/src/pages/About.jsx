import Card from '../components/Card'
import PageHeader from '../components/PageHeader'

const items = [['Problem statement', 'Small businesses often keep stock and sales in notebooks or scattered files, so decisions rely on guesswork.'],
  ['Target users', 'Owners and managers of small shops, distributors and service businesses.'],
  ['Objectives', 'Record inventory and sales, highlight low stock, summarise performance and offer AI-assisted advice.']]

export default function About() {
  return (
    <>
      <PageHeader title="About BizIntel AI" text="An AI-powered business management and decision support platform for small businesses." />
      <div className="grid gap-4 md:grid-cols-3">{items.map(([t, d]) => <Card key={t} title={t} description={d} />)}</div>
    </>
  )
}
