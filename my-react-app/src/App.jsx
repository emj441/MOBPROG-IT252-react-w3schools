function Card({ title, children }) {
  return (
    <div style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <>
      <h1>React Props Children</h1>
      <Card title="Card 1">
        <p>This paragraph is passed as children.</p>
      </Card>
      <Card title="Card 2">
        <button>I am a child too</button>
      </Card>
    </>
  );
}