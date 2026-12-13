import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore'
import db from '../db.js'

function Contacts () {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'contacts'), orderBy('lastName'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = []
        snapshot.forEach((doc) => {
          const docData = doc.data()
          data.push({
            id: doc.id,
            ...docData,
            firstName: docData.firstName ?? docData.firstname ?? '',
            lastName: docData.lastName ?? docData.lastname ?? ''
          })
        })
        setContacts(data)
        setLoading(false)
        setError('')
      },
      (err) => {
        setError(err.message || 'Unable to load contacts from Firestore.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  function formHandler (e) {
    e.preventDefault()
  }

  function inputHandler (e) {
    setSearch(e.target.value)
  }

  const sortedContacts = [...contacts].sort((a, b) => {
    const lastA = (a.lastName || '').trim()
    const lastB = (b.lastName || '').trim()
    const lastCompare = lastA.localeCompare(lastB, undefined, { sensitivity: 'base' })
    if (lastCompare !== 0) {
      return lastCompare
    }

    const firstA = (a.firstName || '').trim()
    const firstB = (b.firstName || '').trim()
    return firstA.localeCompare(firstB, undefined, { sensitivity: 'base' })
  })

  const searchTerm = search.toLowerCase().trim()
  const filteredContacts = sortedContacts.filter((contact) => {
    if (!searchTerm) {
      return true
    }
    const first = (contact.firstName || '').toLowerCase()
    const last = (contact.lastName || '').toLowerCase()
    const fullName = `${first} ${last}`.trim()
    const reverseName = `${last} ${first}`.trim()
    return (
      first.includes(searchTerm) ||
      last.includes(searchTerm) ||
      fullName.includes(searchTerm) ||
      reverseName.includes(searchTerm)
    )
  })

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Contacts</h1>
          <p className="subtitle">
            {filteredContacts.length} {filteredContacts.length === 1 ? 'contact' : 'contacts'} sorted alphabetically by last name
          </p>
        </div>
        <Link to="/new" className="btn btn-primary">
          + Add Contact
        </Link>
      </div>

      <form className="search-bar" onSubmit={formHandler}>
        <input
          type="text"
          className="search-input"
          value={search}
          onChange={inputHandler}
          placeholder="Search contacts by first or last name..."
          aria-label="Search contacts by first or last name"
        />
        {search ? (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSearch('')}
          >
            Clear
          </button>
        ) : ''}
      </form>

      {error ? (
        <div className="alert alert-error">
          <strong>Firestore connection issue:</strong> {error}
        </div>
      ) : ''}

      {loading ? (
        <div className="empty-state">
          <p>Loading contacts...</p>
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="empty-state">
          <h2>{searchTerm ? 'No matching contacts' : 'No contacts yet'}</h2>
          <p>
            {searchTerm
              ? `No contacts match "${search}". Try a different name.`
              : 'Get started by adding your first contact.'}
          </p>
          {!searchTerm ? (
            <Link to="/new" className="btn btn-primary">
              + New Contact
            </Link>
          ) : ''}
        </div>
      ) : (
        <div className="contacts-list">
          {filteredContacts.map((contact) => {
            const initials = `${(contact.firstName || '').substring(0, 1)}${(contact.lastName || '').substring(0, 1)}`.toUpperCase() || '?'
            return (
              <div key={contact.id} className="contact-card">
                <div className="contact-card-main">
                  <div className="avatar" aria-hidden="true">
                    {initials}
                  </div>
                  <div className="contact-summary">
                    <Link to={`/contact/${contact.id}`} className="contact-name-link">
                      {contact.firstName} <strong>{contact.lastName}</strong>
                    </Link>
                    <p className="contact-meta">{contact.email}</p>
                    {contact.phone ? <p className="contact-meta">{contact.phone}</p> : ''}
                  </div>
                </div>
                <Link to={`/contact/${contact.id}`} className="btn btn-secondary btn-sm">
                  Details
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default Contacts
