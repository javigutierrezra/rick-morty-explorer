import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CharacterDetail from "./pages/CharacterDetail";
import Search from "./pages/Search";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <div>
      {/* Navbar con Bootstrap */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Rick & Morty Explorer
          </Link>

          <div>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Inicio
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/search">
                  Buscar personajes
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Rutas envueltas en ErrorBoundary */}
      <div className="container">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/character/:id" element={<CharacterDetail />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default App;