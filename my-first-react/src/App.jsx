import './App.css'

function App() {

  return (
    <>
      <h1>React Core Concepts</h1>
      <Person></Person>
      <Sports></Sports>
      <Players name='Mushfic' runs='300'></Players>
      <Players name='Tamim' runs='289'></Players>
      <Pet></Pet>
      <Salami event='Winter' amount='2000'></Salami>
      <Salami event='Graduation'></Salami>
      <Developer name='Sifad' tech='TypeScript'></Developer>
      <Developer name='Hasib' tech='NextJs'></Developer>
      <Developer name='Jahid' tech='JavaScript'></Developer>
      <Person></Person>
    </>
  )
}


function Players({ name, runs }) {
  return(
    <div style={{
      border: '1px solid yellow',
      borderRadius: '10px',
      backgroundColor: 'brown',
      color: 'white',
      width: '200px',
      margin: '6px auto',
      padding: '10px 10px 20px'
    }}>
      <h2>Name: {name}</h2>
      <p>Runs: {runs}</p>
    </div>
  )
}

function Salami({ event, amount = 0 }) {
  return(
    <>
      <h2>Salami For: {event}</h2>
      <h2>Amount: {amount}</h2>
    </>
  )
}

function Person() {
  const name = 'Sifad';
  const age = 19;

  const personStyle = {
    color: 'yellow',
    fontSize: '30px'
  }

  return (
    <h2 style={personStyle}>I am a person {name} {age}</h2>
  )
}

function Pet() {
  return (
    <h2>Cat</h2>
  )
}

function Sports() {
  return (
    <div className='sports'>
      <h2>Playing</h2>
      <p>Losing</p>
    </div>
  )
}

function Developer(props) {
  console.log(props)
  return (
    <div style={{
      border: '1px solid yellow',
      borderRadius: '10px',
      backgroundColor: 'brown',
      color: 'white',
      width: '200px',
      margin: '6px auto',
      padding: '10px 10px 20px'
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}

export default App
