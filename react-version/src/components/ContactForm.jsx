import { useState } from 'react'
import { contactSectors } from '../data/content.js'
import './ContactForm.css'

const EMPTY = { name: '', org: '', email: '', sector: '', message: '' }

/** ContactForm — front-end only: validates and shows a success state (no backend). */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: false }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = true
    if (!/.+@.+\..+/.test(values.email)) next.email = true
    if (!values.message.trim()) next.message = true
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) { setSent(false); return }
    setSent(true)
    setValues(EMPTY)
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={update}
          className={errors.name ? 'invalid' : ''} autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="org">Organisation</label>
        <input id="org" name="org" value={values.org} onChange={update} autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={update}
          className={errors.email ? 'invalid' : ''} autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="sector">Sector</label>
        <select id="sector" name="sector" value={values.sector} onChange={update}>
          <option value="">Select…</option>
          {contactSectors.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="message">What are you trying to change?</label>
        <textarea id="message" name="message" rows="4" value={values.message} onChange={update}
          className={errors.message ? 'invalid' : ''} />
      </div>
      <div className="field--full form-footer">
        <button type="submit" className="btn btn--primary">Send message</button>
        {sent && <p className="form-status" role="status">Thanks — we'll be in touch shortly.</p>}
        {Object.keys(errors).length > 0 &&
          <p className="form-status form-status--error" role="alert">Please complete the required fields.</p>}
      </div>
    </form>
  )
}
