import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  userId: ref('User', true),
  role: { type: String, enum: ['owner', 'admin', 'manager', 'salesperson', 'inventory_staff', 'accountant'], required: true },
  active: { type: Boolean, default: true },
})
schema.index({ businessId: 1, userId: 1 }, { unique: true })
export default mongoose.model('Membership', schema)
