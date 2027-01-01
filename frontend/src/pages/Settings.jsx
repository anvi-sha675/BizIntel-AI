import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { getHealth } from '../services/api'

const sections = { Profile: ['Name', 'Email'], Business: ['Business name', 'Business type'] }

export default function Settings() {
  const [status, setStatus] = useState('Not checked')
  const check = () => getHealth().then(() => setStatus('Backend is running')).catch(() => setStatus('Backend is not reachable'))
  return (
    <>
      <PageHeader title="Settings" text="Saving is planned for a later week." />
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(sections).map(([title, fields]) => (
          <section key={title} className="box space-y-3"><h2 className="font-semibold">{title}</h2>
            {fields.map((f) => <label key={f} className="block text-sm">{f}<input className="field" /></label>)}
          </section>
        ))}
      </div>
      <button className="btn mt-4" onClick={check}>Check backend</button> <span role="status" className="text-sm">{status}</span>
    </>
  )
}
