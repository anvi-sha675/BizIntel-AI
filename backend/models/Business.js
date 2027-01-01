import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  type: { type: String, trim: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  settings: { currency: { type: String, default: 'INR' }, timezone: { type: String, default: 'Asia/Kolkata' } },
}, { timestamps: true })
export default mongoose.model('Business', schema)
