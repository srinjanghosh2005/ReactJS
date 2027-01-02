import { useState } from 'react'

function App() {

  let [counter, setCounter] = useState(15);

  // let counter = 15;

  const addValue = () => {
    counter = counter + 1;
    console.log("clicked", counter);
    setCounter(counter)
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Lemon Tea</h1>
      <h2>Counter: {counter}</h2>

      <button
      onClick={addValue}
      >Add Value</button>
      <br />
      <button
      onClick={removeValue}
      >Remove Value</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App
