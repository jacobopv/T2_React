import { useState } from 'react'
import { NavLink } from 'react-router-dom'

// Orden del navbar: sesión, registro, recuperar, API y por último Prop
const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/login', label: 'Iniciar sesión' },
  { to: '/registrar', label: 'Registrarse' },
  { to: '/recuperarcontra', label: 'Recuperar contraseña' },
  { to: '/rickandmorty', label: 'Rick and Morty' },
  { to: '/prop', label: 'Prop' },
]

export const Header = () => {
  // El menú hamburguesa se controla con estado de React (sin JS de Bootstrap)
  const [open, setOpen] = useState(false)

  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div className="container-fluid">
          <NavLink className="navbar-brand fw-bold" to="/" onClick={() => setOpen(false)}>
            Phone Zone
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="menuPrincipal"
            aria-expanded={open}
            aria-label="Abrir menú"
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="menuPrincipal">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {links.map((link) => (
                <li className="nav-item" key={link.to}>
                  <NavLink
                    className="nav-link"
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
