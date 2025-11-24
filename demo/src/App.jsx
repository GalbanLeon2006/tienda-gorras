import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './assets/home'
import Mission from './assets/Mision'
import Vision from './assets/Vision'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Tienda de Gorras YG</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/mision">Todo lo disponible</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/vision">Colaboraciones</Link>
              </li>
              
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/mision" element={<Mission />} />
          <Route path="/vision" element={<Vision />} />
        </Routes>
      </div>

      <footer>
  <div className="container-fluid bg-dark p-5 text-center text-light">
    <p>© 2025 Tienda de Gorras. Todos los derechos reservados.</p>
  </div>
</footer>

    </BrowserRouter>
  )
}

export default App
