export default function StatCard({ label, value }) {
  return <div className="box"><p className="text-sm text-gray-600">{label}</p><p className="text-2xl font-bold">{value}</p></div>
}
