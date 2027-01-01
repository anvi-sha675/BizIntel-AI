export default function PageHeader({ title, text, demo, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-600">{text}</p>
        {demo && <p className="mt-1 text-sm text-amber-700">Demo data only.</p>}
      </div>
      {children}
    </div>
  )
}
