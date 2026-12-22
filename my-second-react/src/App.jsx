import './App.css';
import Counter from './Counter';
import Batsman from './Batsman';

function App() {
  function clickHandler() {
    alert('Clicked 1.')
  }

  const clickHandler3 = () => {
    alert('Clicked 3.')
  }

  function handlerAdd5(num) {
    const number = num + 5;
    alert('added', number)
  }
  return (
    <>
      <section id="center">
        <h1>Get started</h1>

        <Batsman></Batsman>
        <Counter></Counter>

        <button onClick={clickHandler}>Click Me</button>
        <button onClick={function clickHandler2() { alert('Clicked 2.') }}>Click Me</button>
        <button onClick={clickHandler3}>Click Me</button>
        <button onClick={() => alert('Clicked 4.')}>Click Me</button>
        <button onClick={() => handlerAdd5(5)}>Click Me</button>
      </section>
    </>
  )
}

export default App
