import './App.css';
import ToDo from './ToDo';
import ToDo2 from './conditional/ToDo2';
import ToDo3 from './conditional/ToDo3';
import ToDo4 from './conditional/ToDo4';
import ToDo5 from './conditional/ToDo5';
import ToDo6 from './conditional/ToDo6';
import ToDo7 from './conditional/ToDo7';
import Actor from './Actor';
import Singer from './Singer';

function App() {
  const time = '50min';

  const actors = ['Shakib Khan', 'Salman Shah', 'Abdur Rajjak', 'Manna', 'Chanchal Chowdhury'];
  const singers = [
    { id: 1, name: 'Tahsan', age: 31 },
    { id: 2, name: 'Fazlur', age: 60 },
    { id: 3, name: 'Hridoy Khan', age: 40 },
  ];

  return (
    <>
      <h1>React Core Concepts</h1>

      <div style={{ margin: '40px' }}>
        {
          actors.map(actor => <Actor key={actor} actor={actor}></Actor>)
        }
      </div>

      <div style={{ margin: '40px' }}>
        {
          singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
        }
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '50px'
      }}>
        <ToDo task='Learn React'></ToDo>
        <ToDo task='Revise Js'></ToDo>
        <ToDo task='Take A Shower'></ToDo>
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '50px'
      }}>
        <ToDo2 task='Learn React' isDone={true} time={time}></ToDo2>
        <ToDo2 task='Revise Js' isDone={true} time={'100'}></ToDo2>
        <ToDo2 task='Take A Shower' isDone={false}></ToDo2>
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '30px'
      }}>
        <ToDo3 task='Learn React' isDone={true} time={time}></ToDo3>
        <ToDo3 task='Revise Js' isDone={true} time={'100'}></ToDo3>
        <ToDo3 task='Take A Shower' isDone={false}></ToDo3>
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '20px'
      }}>
        <ToDo4 task='Learn React' isDone={true} time={50}></ToDo4>
        <ToDo4 task='Revise Js' isDone={true} time={'100'}></ToDo4>
        <ToDo4 task='Take A Shower' isDone={false}></ToDo4>
      </div>

      <div style={{
        height: '6vh',
        marginBottom: '50px'
      }}>
        <ToDo5 task='Learn React' isDone={true} time={50}></ToDo5>
        <ToDo5 task='Revise Js' isDone={true} time={'100'}></ToDo5>
        <ToDo5 task='Take A Shower' isDone={false}></ToDo5>
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '50px'
      }}>
        <ToDo6 task='Learn React' isDone={true} time={50}></ToDo6>
        <ToDo6 task='Revise Js' isDone={true} time={'100'}></ToDo6>
        <ToDo6 task='Take A Shower' isDone={false}></ToDo6>
      </div>

      <div style={{
        height: '12vh',
        marginBottom: '50px'
      }}>
        <ToDo7 task='Learn React' isDone={true} time={50}></ToDo7>
        <ToDo7 task='Revise Js' isDone={true} time={'100'}></ToDo7>
        <ToDo7 task='Take A Shower' isDone={false}></ToDo7>
      </div>

      <div>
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
      </div>
    </>
  )
}

function Players({ name, runs }) {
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
      <h2>Name: {name}</h2>
      <p>Runs: {runs}</p>
    </div>
  )
}

function Salami({ event, amount = 0 }) {
  return (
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
