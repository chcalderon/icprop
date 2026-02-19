import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PropertyManagement from './pages/PropertyManagement';
import ContactPage from './pages/ContactPage';
import VerifyAccount from './pages/VerifyAccount';
import Login from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './component/PrivateRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { user, logout } = useAuth();
  return (
    
      <Router>
        <>
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
              <Link className="navbar-brand" to="/">
                <img src="/images/logoweb.png" alt="I C Propiedades" className="img-fluid rounded" width={300} />
              </Link>
              <div>
                <ul className="navbar-nav">
                  { user?.role === 'admin' && 
                    <li className="nav-item">
                      <Link className="nav-link" to="/manage">Gestionar Propiedades</Link>
                    </li>
                  }
                  <li className="nav-item">
                    <Link className="nav-link" to="/contact">Contacto</Link>
                  </li>
                  { user ? (
                      <button onClick={logout}>Cerrar sesión</button>
                    ) : (
                      <Link to="/login">Iniciar sesión</Link>
                    )
                  }
                </ul>
              </div>
            </div>
          </nav>
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/manage" element={<PrivateRoute requiredRole="admin"><PropertyManagement /></PrivateRoute>} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/verify/:token" element={<VerifyAccount />} />
            </Routes>
          </div>
        </>
      </Router>
    
  );
}

export default App;
