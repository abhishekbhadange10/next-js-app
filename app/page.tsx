import Link from 'next/link';

export const metadata = {
  title: "Home | Demo App",
};

export default function Page() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* Header */}
      <header style={{ marginBottom: "20px" }}>
        <h1>🚀 Demo Dashboard</h1>
        <p>Welcome to your Next.js App Router demo</p>
      </header>

      {/* Navigation Section */}
      <section style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Link href="/counter">
          <button style={buttonStyle}>Go to Counter</button>
        </Link>

        <Link href="/about">
          <button style={buttonStyle}>About Page</button>
        </Link>
      </section>

      {/* Content Section */}
      <section>
        <h2>📌 Features</h2>
        <ul>
          <li>App Router based navigation</li>
          <li>File-based routing</li>
          <li>Reusable components</li>
        </ul>
      </section>

    </div>
  );
}

const buttonStyle: React.CSSProperties = {
  padding: "10px 15px",
  backgroundColor: "#0070f3",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};