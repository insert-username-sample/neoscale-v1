import WhoWeAre from "@/components/WhoWeAre";

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: 'var(--background)',
    }}>
      {/* Placeholder Hero */}
      <section style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          NEOSCALE
        </h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.8 }}>
          WE CREATE. WE DISTRIBUTE. WE SCALE.
        </p>
      </section>

      {/* Who We Are Section */}
      <WhoWeAre />
    </main>
  );
}
