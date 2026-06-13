import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div style={{ width: '200px', background: '#0f172a', height: '100vh', padding: '20px' }}>
      <ul style={{ listStyle: 'none' }}>
        <li><Link to="/" style={{ color: 'white' }}>Inicio</Link></li>
        <li><Link to="/Conceptos" style={{ color: 'white' }}>Conceptos</Link></li>
        <li><Link to="/Estado" style={{ color: 'white' }}>Estado</Link></li>
        <li><Link to="/Participacion" style={{ color: 'white' }}>Participación</Link></li>
      </ul>
    </div>
  );
}