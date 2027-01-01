import mongoose from 'mongoose'

const { ObjectId } = mongoose.Schema.Types
export const ref = (model, required = false) => ({ type: ObjectId, ref: model, required })
export const money = { type: Number, min: 0, default: 0 }
export const lineItem = [{ product: ref('Product', true), quantity: { type: Number, required: true, min: 1 }, unitPrice: { ...money, required: true } }]
export const hasItems = [(items) => items.length > 0, 'At least one item is required']

// Every business-owned record is scoped by businessId
export const tenantSchema = (fields) =>
  new mongoose.Schema({ businessId: { ...ref('Business', true), index: true }, ...fields }, { timestamps: true })
