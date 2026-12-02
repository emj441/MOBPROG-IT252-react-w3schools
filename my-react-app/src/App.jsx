
import './App.css'

function App() {
  // ---------- JSX Intro ----------
  const introElement = <h2>Hello, this is a JSX element!</h2>

  // ---------- JSX Expressions ----------
  const name = 'Kith'
  const a = 5
  const b = 10

  // ---------- JSX Attributes ----------
  const imageUrl = 'https://vitejs.dev/logo.svg'
  const linkUrl = 'https://www.w3schools.com/react/react_jsx.asp'

  // ---------- JSX If Statements ----------
  const isLoggedIn = true
  const age = 20

  let message
  if (age >= 18) {
    message = <p>You are an adult.</p>
  } else {
    message = <p>You are a minor.</p>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>React JSX Practice</h1>

      {/* JSX Intro */}
      <section>
        <h2>1. React JSX Intro</h2>
        {introElement}
        <p>JSX lets us write HTML-like code inside JavaScript.</p>
      </section>

      {/* JSX Expressions */}
      <section>
        <h2>2. React JSX Expressions</h2>
        <p>My name is {name}</p>
        <p>
          {a} + {b} = {a + b}
        </p>
        <p>Uppercase name: {name.toUpperCase()}</p>
      </section>

      {/* JSX Attributes */}
      <section>
        <h2>3. React JSX Attributes</h2>
        <img src={imageUrl} alt="Vite logo" width="100" className="logo" />
        <br />
        <a href={linkUrl} target="_blank" rel="noreferrer">
          Visit W3Schools JSX page
        </a>
      </section>

      {/* JSX If Statements */}
      <section>
        <h2>4. React JSX If Statements</h2>
        {/* if statement outside the JSX */}
        {message}
        {/* ternary operator inside the JSX */}
        {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
        {/* && operator */}
        {age >= 18 && <p>You can vote.</p>}
      </section>
    </div>
  )
}

export default App