import { useState } from 'react'
import { Link } from 'react-router-dom'
import { validateAuth } from '../utils/validate'
import PageHeader from './PageHeader'

export default function AuthForm({ title, altTo, altText }) {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const found = validateAuth(values)
    setErrors(found)
    setMessage(Object.keys(found).length ? '' : 'Input looks valid. Authentication is not built yet.')
  }
  return (
    <div className="mx-auto max-w-sm">
      <PageHeader title={title} text="Preview only: accounts are not created yet." />
      <form key={title} onSubmit={submit} noValidate className="box space-y-4">
        {['email', 'password'].map((name) => (
          <label key={name} className="block text-sm"><span className="capitalize">{name}</span>
            <input className="field" type={name} value={values[name]} onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
            {errors[name] && <span className="text-red-600">{errors[name]}</span>}
          </label>
        ))}
        <button className="btn w-full">{title}</button>
        <p role="status" className="text-sm">{message}</p>
        <Link to={altTo} className="text-sm text-blue-700">{altText}</Link>
      </form>
    </div>
  )
}
