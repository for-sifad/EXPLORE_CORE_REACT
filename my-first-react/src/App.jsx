import './App.css'

function App() {

  return (
    <>
      <h1>Get started</h1>
      <Person></Person>
      <Sports></Sports>
      <Pet></Pet>
      <Person></Person>
    </>
  )
}

function Person() {
  const name = 'Sifad';
  const age = 19;
  return (
    <h2>I am a person {name} {age}</h2>
  )
}

function Pet () {
  return (
    <h2>Cat</h2>
  )
}

function Sports() {
  return (
    <>
      <h2>Playing</h2>
      <ul>
        <li>Cricket</li>
        <li>Football</li>
      </ul>
      <p>Losing</p>
    </>
  )
}

export default App
