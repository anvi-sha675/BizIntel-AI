import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  supplierId: ref('Supplier', true),
  items: { type: lineItem, validate: hasItems },
  total: money,
  status: { type: String, enum: ['draft', 'ordered', 'received', 'cancelled'], default: 'draft' },
})
export default mongoose.model('PurchaseOrder', schema)
