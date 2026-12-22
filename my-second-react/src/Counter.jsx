import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    const countHandler = () => {
        const newCount = count + 1;
        setCount(newCount);
    };

    const counterStyle = {
        border: '2px solid red',
        padding: '30px',
        margin: '10px'
    }

    return (
        <div style={counterStyle}>
            <h2>Count: {count}</h2>
            <button onClick={countHandler}>Add</button>
        </div>
    );
};