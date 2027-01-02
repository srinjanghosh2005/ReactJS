import Chai from "./chai"

function App() {
  // injection of variable
  const username = "chai aur react"

  return (
    <>
    <Chai />
    <h1>Lemon Tea {username}</h1>
    <p>test para</p>
    </>
  )
}

export default App;
