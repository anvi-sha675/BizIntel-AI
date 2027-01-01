import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  saleId: ref('Sale', true),
  number: { type: String, required: true },
  total: money, dueDate: Date,
})
schema.index({ businessId: 1, number: 1 }, { unique: true })
export default mongoose.model('Invoice', schema)
