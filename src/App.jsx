import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar'; // Importa el nuevo Navbar
import Home from './pages/Home';
import Conceptos from './pages/Conceptos';
// ... tus otras importaciones

function App() {
  return (
    <Router>
      <Navbar /> {/* Menú superior */}
      <div style={{ display: 'flex' }}>
        <Sidebar /> {/* Menú lateral */}
        <div style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/Home" />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Conceptos" element={<Conceptos />} />
            {/* ... tus otras rutas */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App;