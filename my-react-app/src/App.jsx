import { useState } from 'react'

function App() {
  const [inputs, setInputs] = useState({ firstname: '', lastname: '' })

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value })
  }

  return (
    <div>
      <h1>React Multiple Inputs</h1>
      <form>
        <label>
          First name:
          <input name="firstname" value={inputs.firstname} onChange={handleChange} />
        </label>
        <br />
        <label>
          Last name:
          <input name="lastname" value={inputs.lastname} onChange={handleChange} />
        </label>
      </form>
      <p>Current values: {inputs.firstname} {inputs.lastname}</p>
    </div>
  )
}

export default App