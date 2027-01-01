import mongoose from 'mongoose'
import { tenantSchema, ref, money, lineItem, hasItems } from '../utils/tenantSchema.js'

const schema = tenantSchema({
  name: { type: String, required: true, trim: true },
  sku: { type: String, required: true, trim: true },
  barcode: String, category: String,
  purchasePrice: money, sellingPrice: money, quantity: money, reorderLevel: money,
  expiryDate: Date,
})
schema.index({ businessId: 1, sku: 1 }, { unique: true })
export default mongoose.model('Product', schema)
