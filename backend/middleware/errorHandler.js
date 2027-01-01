import { failure } from '../utils/response.js'

export const notFound = (req, res) => failure(res, 'Route not found', 404)

export const errorHandler = (err, req, res, next) => {
  console.error(err.message)
  const status = err.name === 'ValidationError' ? 400 : err.code === 11000 ? 409 : err.status || 500
  const message = status === 409 ? 'Record already exists' : status < 500 ? err.message : 'Server error'
  failure(res, message, status)
}
