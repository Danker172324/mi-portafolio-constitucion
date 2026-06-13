export default function UnidadCard({ titulo, descripcion, imagen, link }) {
  return (
    <div style={{ 
      border: '1px solid #e2e8f0', 
      borderRadius: '12px', 
      padding: '24px', 
      marginBottom: '20px',
      display: 'flex',
      gap: '20px',
      background: 'white',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
    }}>
      <img src={imagen} alt={titulo} style={{ width: '120px', height: '120px', borderRadius: '8px', objectFit: 'cover' }} />
      <div>
        <h3 style={{ margin: '0 0 10px 0' }}>{titulo}</h3>
        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>{descripcion}</p>
        <a href={link} style={{ color: '#2563eb', fontWeight: 'bold', textDecoration: 'none' }}>Leer unidad →</a>
      </div>
    </div>
  );
}