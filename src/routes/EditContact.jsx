import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import db from '../db.js'
import ContactForm from '../components/ContactForm'

function EditContact () {
  const params = useParams()
  const navigate = useNavigate()
  const [initialValues, setInitialValues] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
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
          setInitialValues({
            firstName: data.firstName ?? data.firstname ?? '',
            lastName: data.lastName ?? data.lastname ?? '',
            email: data.email || '',
            phone: data.phone || '',
            address: data.address || '',
            notes: data.notes || ''
          })
        } else {
          setInitialValues(null)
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

  function updateContactHandler (contactData) {
    if (!contactData.firstName || !contactData.lastName || !contactData.email) {
      setError('First Name, Last Name, and Email are required.')
      return
    }

    setSubmitting(true)
    setError('')

    updateDoc(doc(db, 'contacts', params.id), contactData)
      .then(() => {
        navigate(`/contact/${params.id}`)
      })
      .catch((err) => {
        setError(err.message || 'Failed to update contact.')
        setSubmitting(false)
      })
  }

  if (loading) {
    return (
      <section className="page">
        <div className="empty-state">
          <p>Loading contact...</p>
        </div>
      </section>
    )
  }

  if (!initialValues) {
    return (
      <section className="page">
        <div className="empty-state">
          <h2>Contact Not Found</h2>
          <p>{error || 'Unable to locate this contact for editing.'}</p>
          <Link to="/" className="btn btn-primary">
            Back to Contacts
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="breadcrumb">
        <Link to={`/contact/${params.id}`} className="back-link">
          ← Back to Contact Details
        </Link>
      </div>

      <div className="form-card">
        <h1>Edit Contact</h1>
        <p className="subtitle">Update contact information and save changes.</p>

        <ContactForm
          initialValues={initialValues}
          submitLabel="Save Changes"
          cancelTo={`/contact/${params.id}`}
          onSubmit={updateContactHandler}
          submitting={submitting}
          error={error}
        />
      </div>
    </section>
  )
}

export default EditContact
