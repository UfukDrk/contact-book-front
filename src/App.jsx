import { Outlet, Link, NavLink } from 'react-router-dom'

function App () {
  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-badge">CB</span>
            <span>Contact Book</span>
          </Link>

          <nav className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              All Contacts
            </NavLink>
            <NavLink
              to="/new"
              className={({ isActive }) => isActive ? 'nav-link nav-cta active' : 'nav-link nav-cta'}
            >
              + New Contact
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

export default App
