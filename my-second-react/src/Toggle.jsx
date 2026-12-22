import { useState } from "react";

export default function Toggle() {
    const [toggle, setToggle] = useState(true);
    const toggleHandler = () => {
        setToggle(!toggle);
    }

    return (
        <div>
            <h2>{toggle? 'Hello, React Learner!!' : ''}</h2>
            <button onClick={toggleHandler}>{toggle ? 'Show' : 'Hide'}</button>
        </div>
    )
}