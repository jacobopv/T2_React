import { Link } from 'react-router-dom'

export const Registrer = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-6">
          <form className="card card-body p-4 shadow-sm" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-center mb-4">Registrarse</h3>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="registroNombre" className="form-label">Nombre</label>
                <input type="text" id="registroNombre" className="form-control" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="registroApellido" className="form-label">Apellido</label>
                <input type="text" id="registroApellido" className="form-control" required />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="registroCorreo" className="form-label">Correo electrónico</label>
              <input type="email" id="registroCorreo" className="form-control" placeholder="nombre@ejemplo.com" required />
            </div>

            <div className="mb-3">
              <label htmlFor="registroContrasena" className="form-label">Contraseña</label>
              <input type="password" id="registroContrasena" className="form-control" required />
            </div>

            <div className="mb-3">
              <label htmlFor="registroConfirmar" className="form-label">Confirmar contraseña</label>
              <input type="password" id="registroConfirmar" className="form-control" required />
            </div>

            <div className="form-check mb-3">
              <input type="checkbox" id="registroTerminos" className="form-check-input" required />
              <label htmlFor="registroTerminos" className="form-check-label">
                Acepto los términos y condiciones
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">Crear cuenta</button>

            <p className="text-center small mb-0">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
