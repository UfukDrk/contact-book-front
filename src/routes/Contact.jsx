import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db.js'

function Contact () {
  const params = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    getDoc(doc(db, 'contacts', params.id))
      .then((document) => {
        if (!active) return
        if (document.exists()) {
          const data = document.data()
          setContact({
            id: document.id,
            ...data,
            firstName: data.firstName ?? data.firstname ?? '',
            lastName: data.lastName ?? data.lastname ?? ''
          })
        } else {
          setContact(null)
          setError('Contact not found.')
        }
        setLoading(false)
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load contact.')
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [params.id])

  function deleteHandler () {
    setDeleting(true)
    deleteDoc(doc(db, 'contacts', params.id))
      .then(() => {
        navigate('/')
      })
      .catch((err) => {
        setError(err.message || 'Failed to delete contact.')
        setDeleting(false)
      })
  }

  if (loading) {
    return (
      <section className="page">
        <div className="empty-state">
          <p>Loading contact details...</p>
        </div>
      </section>
    )
  }

  if (!contact) {
    return (
      <section className="page">
        <div className="empty-state">
          <h2>Contact Not Found</h2>
          <p>{error || 'This contact does not exist or may have been deleted.'}</p>
          <Link to="/" className="btn btn-primary">
            Back to Contacts
          </Link>
        </div>
      </section>
    )
  }

  const initials = `${(contact.firstName || '').substring(0, 1)}${(contact.lastName || '').substring(0, 1)}`.toUpperCase() || '?'
  const standardKeys = ['id', 'firstName', 'lastName', 'firstname', 'lastname', 'email', 'phone', 'address', 'notes']
  const extraFields = []
  for (const key in contact) {
    if (!standardKeys.includes(key) && contact[key]) {
      extraFields.push({ key, value: contact[key] })
    }
  }

  return (
    <section className="page">
      <div className="breadcrumb">
        <Link to="/" className="back-link">
          ← Back to Contacts
        </Link>
      </div>

      {error ? <div className="alert alert-error">{error}</div> : ''}

      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-identity">
            <div className="avatar avatar-lg" aria-hidden="true">
              {initials}
            </div>
            <div>
              <h1>{contact.firstName} {contact.lastName}</h1>
              <p className="detail-email">{contact.email}</p>
            </div>
          </div>

          <div className="detail-actions">
            <Link to={`/edit/${contact.id}`} className="btn btn-primary">
              Edit Contact
            </Link>
            <button
              type="button"
              className="btn btn-danger"
              onClick={deleteHandler}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete Contact'}
            </button>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-row">
            <span className="detail-label">First Name</span>
            <span className="detail-value">{contact.firstName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Last Name</span>
            <span className="detail-value">{contact.lastName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email</span>
            <span className="detail-value">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </span>
          </div>
          {contact.phone ? (
            <div className="detail-row">
              <span className="detail-label">Phone</span>
              <span className="detail-value">
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              </span>
            </div>
          ) : ''}
          {contact.address ? (
            <div className="detail-row">
              <span className="detail-label">Address</span>
              <span className="detail-value">{contact.address}</span>
            </div>
          ) : ''}
          {contact.notes ? (
            <div className="detail-row">
              <span className="detail-label">Notes</span>
              <span className="detail-value">{contact.notes}</span>
            </div>
          ) : ''}
          {extraFields.map((field) => (
            <div key={field.key} className="detail-row">
              <span className="detail-label">{field.key}</span>
              <span className="detail-value">{String(field.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
