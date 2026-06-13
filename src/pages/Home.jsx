import UnidadCard from '../components/UnidadCard';

export default function Home() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', padding: '40px' }}>
      <section>
        <h1>Unidades Temáticas</h1>
        <UnidadCard 
          titulo="Conceptos Fundamentales de la Política" 
          descripcion="La política es una actividad fundamental para la organización de las sociedades..."
          imagen="tu_imagen.jpg" 
          link="/conceptos"
        />
        {/* Agrega más UnidadCard aquí */}
      </section>

      <aside style={{ background: '#f8fafc', padding: '24px', borderRadius: '12px', height: 'fit-content', border: '1px solid #e2e8f0' }}>
        <h3>Juan Sebastian Sandoval</h3>
        <p>Ingeniería de Sistemas - Semestre IV</p>
        <hr style={{ border: '0', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />
        <p><strong>Asignatura:</strong> Constitución Política</p>
        <p><strong>Periodo:</strong> 2026</p>
      </aside>
    </div>
  );
}