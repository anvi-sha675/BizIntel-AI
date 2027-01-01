import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { products, stockStatus } from '../utils/demoData'

export default function Inventory() {
  return (
    <>
      <PageHeader title="Inventory" text="Products and stock levels." demo><button className="btn opacity-50" disabled>Add product (planned)</button></PageHeader>
      <DataTable columns={['Product', 'SKU', 'Category', 'Quantity', 'Status']} rows={products.map((p) => [...p, stockStatus(p[3])])} />
    </>
  )
}
