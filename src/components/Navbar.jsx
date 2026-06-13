import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header style={{ 
      background: '#0f172a', 
      padding: '15px 30px', 
      color: 'white', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center' 
    }}>
      <h2>CONSTITUCIÓN POLÍTICA UT</h2>
      <nav>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', marginRight: '20px' }}>Inicio</Link>
        <Link to="/Conceptos" style={{ color: 'white', textDecoration: 'none' }}>Temas</Link>
      </nav>
    </header>
  );
}