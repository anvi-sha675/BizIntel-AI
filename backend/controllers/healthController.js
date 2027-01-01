import mongoose from 'mongoose'
import { success } from '../utils/response.js'

export const getHealth = (req, res) =>
  success(res, { status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
