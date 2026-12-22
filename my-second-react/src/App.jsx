import './App.css';
import Counter from './Counter';
import Batsman from './Batsman';
import Users from './Users';
import { Suspense } from 'react';
import Posts from './Posts';
import Albams from './Albams';
import StateCounter from './StateCounter';
import Toggle from './Toggle';
import Companies from './Companies';

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').then((res) => res.json());

const fetchPosts = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}

const fetchCompanies = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json();
}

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

  const postPromise = fetchPosts();

  const companiesPromise = fetchCompanies();

  return (
    <>
      <section id="center">
        <h1>Get started</h1>
        <Toggle></Toggle>
        <StateCounter></StateCounter>

        <Batsman></Batsman>
        <Counter></Counter>

        <button onClick={clickHandler}>Click Me</button>
        <button onClick={function clickHandler2() { alert('Clicked 2.') }}>Click Me</button>
        <button onClick={clickHandler3}>Click Me</button>
        <button onClick={() => alert('Clicked 4.')}>Click Me</button>
        <button onClick={() => handlerAdd5(5)}>Click Me</button>

        <Suspense fallback={<p>...LOADING...</p>}>
          <Companies companiesPromise={companiesPromise}></Companies>
        </Suspense>

        <Albams></Albams>

        <Suspense fallback={<p>...LOADING...</p>}>
          <Users fetchUsers={fetchUsers}></Users>
        </Suspense>

        <Suspense fallback={<p>...LOADING...</p>}>
          <Posts postPromise={postPromise}></Posts>
        </Suspense>
      </section>
    </>
  )
}

export default App
