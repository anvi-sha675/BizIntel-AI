import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, match: [/^\S+@\S+\.\S+$/, 'Invalid email'], required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
}, { timestamps: true })
export default mongoose.model('User', schema)
