export default function DataTable({ columns, rows }) {
  return (
    <div className="box overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead><tr>{columns.map((c) => <th key={c} className="p-2">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-gray-200">{r.map((v, i) => <td key={i} className="p-2">{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}
