import { Link } from 'react-router-dom'

export const Contrasena = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <form className="card card-body p-4 shadow-sm" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-center mb-2">Recuperar contraseña</h3>
            <p className="text-body-secondary text-center small mb-4">
              Escribe tu correo y te enviaremos las instrucciones para restablecerla.
            </p>

            <div className="mb-3">
              <label htmlFor="correoRecuperar" className="form-label">Correo electrónico</label>
              <input type="email" id="correoRecuperar" className="form-control" placeholder="nombre@ejemplo.com" required />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">Enviar enlace</button>

            <p className="text-center small mb-0">
              <Link to="/login">&larr; Volver a iniciar sesión</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
