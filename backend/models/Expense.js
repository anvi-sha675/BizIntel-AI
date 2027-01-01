import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  category: { type: String, required: true, trim: true },
  amount: { ...money, required: true },
  date: { type: Date, default: Date.now },
  note: String,
})
export default mongoose.model('Expense', schema)
