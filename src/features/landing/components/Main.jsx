import { Fragment } from 'react'

// Respeta el "base" de vite (por si se publica en GitHub Pages)
const BASE = import.meta.env.BASE_URL

const columns = [
  {
    img: `${BASE}phone-1.svg`,
    title: 'Gama de entrada',
    text: 'Una excelente opción para tener tu primer smartphone. Ideal para llamadas, redes sociales, fotos del día a día y estudiantes que buscan un buen precio.',
  },
  {
    img: `${BASE}phone-2.svg`,
    title: 'Gama media',
    text: 'El mejor equilibrio entre rendimiento, batería y cámara. Perfecto para videojuegos ligeros, streaming y hacer varias tareas al mismo tiempo.',
  },
  {
    img: `${BASE}phone-3.svg`,
    title: 'Gama alta',
    text: 'Procesadores de última generación, pantallas AMOLED y cámaras profesionales para quienes quieren lo mejor en tecnología móvil.',
  },
]

const featurettes = [
  {
    title: 'Pantallas que te enamoran.',
    text: 'Las pantallas AMOLED ofrecen negros profundos, colores vivos y tasas de refresco de hasta 120 Hz, para que ver videos, jugar y navegar sea una experiencia fluida.',
    img: `${BASE}phone-feat-1.svg`,
  },
  {
    title: 'Cámaras para cada momento.',
    text: 'Sensores de alta resolución, zoom óptico y modo nocturno te permiten capturar fotos y videos increíbles, de día o de noche, sin necesidad de una cámara profesional.',
    img: `${BASE}phone-feat-2.svg`,
    reverse: true,
  },
  {
    title: 'Batería que te acompaña todo el día.',
    text: 'Con baterías de gran capacidad y carga rápida, tu celular llega al final del día y recupera su energía en pocos minutos.',
    img: `${BASE}phone-feat-3.svg`,
  },
]

export const Main = () => {
  return (
    <main>
      <div className="container py-4">
        {/* Tres columnas */}
        <div className="row text-center">
          {columns.map((item, index) => (
            <div key={item.title} className="col-lg-4 mb-4">
              <img
                src={item.img}
                alt={item.title}
                className="rounded-circle mb-3"
                width="140"
                height="140"
                loading={index === 0 ? 'eager' : 'lazy'}
                style={{ objectFit: 'cover' }}
              />
              <h2 className="fw-normal">{item.title}</h2>
              <p>{item.text}</p>
              <p>
                <button type="button" className="btn btn-secondary">Ver más »</button>
              </p>
            </div>
          ))}
        </div>

        {/* Featurettes */}
        {featurettes.map((item) => (
          <Fragment key={item.title}>
            <hr className="my-5" />
            <div className="row align-items-center">
              <div className={`col-md-7 ${item.reverse ? 'order-md-2' : ''}`}>
                <h2 className="display-6 fw-normal lh-1 mb-3">{item.title}</h2>
                <p className="fs-5 fw-light">{item.text}</p>
              </div>
              <div className={`col-md-5 ${item.reverse ? 'order-md-1' : ''}`}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="img-fluid rounded mx-auto d-block"
                  width="500"
                  height="500"
                  loading="lazy"
                />
              </div>
            </div>
          </Fragment>
        ))}

        <hr className="my-5" />
      </div>
    </main>
  )
}
