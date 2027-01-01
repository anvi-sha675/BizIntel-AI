import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  customerId: ref('Customer'),
  items: { type: lineItem, validate: hasItems },
  subtotal: money, discount: money, tax: money, total: money,
  status: { type: String, enum: ['pending', 'completed', 'cancelled', 'returned'], default: 'pending' },
  paymentStatus: { type: String, enum: ['unpaid', 'partial', 'paid', 'refunded'], default: 'unpaid' },
})
export default mongoose.model('Sale', schema)
