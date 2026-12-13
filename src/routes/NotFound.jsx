import { Link } from 'react-router-dom'

function NotFound () {
  return (
    <section className="page">
      <div className="empty-state">
        <h2>Page Not Found</h2>
        <p>The page you requested does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to Contacts
        </Link>
      </div>
    </section>
  )
}

export default NotFound
