import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import db from '../db.js'
import ContactForm from '../components/ContactForm'

const EMPTY_CONTACT = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  notes: ''
}

function NewContact () {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const initialValues = EMPTY_CONTACT

  function createContactHandler (contactData) {
    if (!contactData.firstName || !contactData.lastName || !contactData.email) {
      setError('First Name, Last Name, and Email are required.')
      return
    }

    setSubmitting(true)
    setError('')

    addDoc(collection(db, 'contacts'), contactData)
      .then((docRef) => {
        navigate(`/contact/${docRef.id}`)
      })
      .catch((err) => {
        setError(err.message || 'Failed to add contact.')
        setSubmitting(false)
      })
  }

  return (
    <section className="page">
      <div className="breadcrumb">
        <Link to="/" className="back-link">
          ← Back to Contacts
        </Link>
      </div>

      <div className="form-card">
        <h1>New Contact</h1>
        <p className="subtitle">Add a new person to your Firestore contact book.</p>

        <ContactForm
          initialValues={initialValues}
          submitLabel="Create Contact"
          cancelTo="/"
          onSubmit={createContactHandler}
          submitting={submitting}
          error={error}
        />
      </div>
    </section>
  )
}

export default NewContact
