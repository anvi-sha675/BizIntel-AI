import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  name: { type: String, required: true, trim: true },
  phone: String,
  email: { type: String, lowercase: true, trim: true },
  address: String,
})
export default mongoose.model('Customer', schema)
