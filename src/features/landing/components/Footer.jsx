import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <div className="container">
      <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
        <div className="text-body-secondary">
          <span>© 2026 Phone Zone, Inc</span>
          <p className="mb-0 mt-2 small">
            <strong>Jacobo Paniagua Valencia</strong>
            <br />
            Ficha: 3494620
            <br />
            Programa de formación: Análisis y desarrollo de software
          </p>
        </div>

        <ul className="nav justify-content-end">
          <li className="nav-item">
            <Link className="nav-link px-2 text-body-secondary" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link px-2 text-body-secondary" to="/login">Iniciar sesión</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link px-2 text-body-secondary" to="/registrar">Registrarse</Link>
          </li>
        </ul>
      </footer>
    </div>
  )
}
