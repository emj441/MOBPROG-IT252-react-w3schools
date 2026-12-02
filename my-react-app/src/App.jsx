function Car({ color, brand }) {
  return <h1>My {color} {brand}!</h1>
}

function App() {
  return <Car color="silver" brand="Porche" />
}

export default App