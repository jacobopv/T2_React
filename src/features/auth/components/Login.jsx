import { Link } from 'react-router-dom'

export const Login = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <form className="card card-body p-4 shadow-sm" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-center mb-4">Iniciar sesión</h3>

            <div className="mb-3">
              <label htmlFor="correoLogin" className="form-label">Correo electrónico</label>
              <input type="email" id="correoLogin" className="form-control" placeholder="nombre@ejemplo.com" required />
              <div className="form-text">Nunca compartiremos tu correo con nadie.</div>
            </div>

            <div className="mb-3">
              <label htmlFor="contrasenaLogin" className="form-label">Contraseña</label>
              <input type="password" id="contrasenaLogin" className="form-control" required />
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input type="checkbox" id="recordarme" className="form-check-input" />
                <label htmlFor="recordarme" className="form-check-label">Recordarme</label>
              </div>
              <Link to="/recuperarcontra" className="small">¿Olvidaste tu contraseña?</Link>
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">Ingresar</button>

            <p className="text-center small mb-0">
              ¿No tienes cuenta? <Link to="/registrar">Regístrate</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
