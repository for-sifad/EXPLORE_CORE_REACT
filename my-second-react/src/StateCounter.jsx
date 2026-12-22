import { useState } from 'react';
import './App.css';

export default function StateCounter() {
    const [count, setCount] = useState(0);

    const addHandler = () => {
        const newCount = count + 1;
        setCount(newCount);
    }

    const removeHandler = () => {
        const newCount = count - 1;
        setCount(newCount);
    }

    const makeZeroHandler = () => {
        const newCount = 0;
        setCount(newCount);
    }

    return (
        <div className='card'>
            <h2>Count: {count}</h2>
            <button onClick={addHandler}>Add One</button>
            <button onClick={removeHandler}>Remove One</button>
            <button onClick={makeZeroHandler}>Make Zero</button>
        </div>
    )
}