import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { sales } from '../utils/demoData'

export default function Sales() {
  return (
    <>
      <PageHeader title="Sales" text="Sales history." demo><button className="btn opacity-50" disabled>Record sale (planned)</button></PageHeader>
      <DataTable columns={['Transaction ID', 'Date', 'Total amount', 'Status']} rows={sales} />
    </>
  )
}
