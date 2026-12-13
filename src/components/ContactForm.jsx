import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function ContactForm ({ initialValues, submitLabel, cancelTo, onSubmit, submitting, error }) {
  const [firstName, setFirstName] = useState(initialValues.firstName || '')
  const [lastName, setLastName] = useState(initialValues.lastName || '')
  const [email, setEmail] = useState(initialValues.email || '')
  const [phone, setPhone] = useState(initialValues.phone || '')
  const [address, setAddress] = useState(initialValues.address || '')
  const [notes, setNotes] = useState(initialValues.notes || '')

  useEffect(() => {
    setFirstName(initialValues.firstName || '')
    setLastName(initialValues.lastName || '')
    setEmail(initialValues.email || '')
    setPhone(initialValues.phone || '')
    setAddress(initialValues.address || '')
    setNotes(initialValues.notes || '')
  }, [
    initialValues.firstName,
    initialValues.lastName,
    initialValues.email,
    initialValues.phone,
    initialValues.address,
    initialValues.notes
  ])

  function formHandler (e) {
    e.preventDefault()

    const contactData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim()
    }

    onSubmit(contactData)
  }

  return (
    <form className="contact-form" onSubmit={formHandler}>
      {error ? <div className="alert alert-error">{error}</div> : ''}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="firstName">
            First Name <span className="required">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g. John"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">
            Last Name <span className="required">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="e.g. Doe"
            required
          />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="email">
            Email <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. john0004@gmail.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 555-555-5555"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="address">Address</label>
        <input
          id="address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="e.g. 1385 Woodroffe Ave, Ottawa, ON"
        />
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes about this contact..."
        />
      </div>

      <div className="form-actions">
        <Link to={cancelTo} className="btn btn-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default ContactForm
