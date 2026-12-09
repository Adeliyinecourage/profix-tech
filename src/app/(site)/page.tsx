// Placeholder homepage. The real design is built in Phase 2 (Brand and Design).
export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--navy)',
        color: 'var(--white)',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', margin: 0 }}>ProFix Tech</h1>
        <p style={{ color: '#7fb0ff', fontSize: '1.25rem', margin: '0.5rem 0 0' }}>Fix. Build. Connect.</p>
        <p style={{ marginTop: '2rem', opacity: 0.7 }}>Foundation in place. Website coming soon.</p>
      </div>
    </main>
  )
}
