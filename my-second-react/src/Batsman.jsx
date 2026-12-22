import { useState } from "react";

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [sixs, setSixs] = useState(0);

    const singleHandles = () => {
        const newRuns = runs + 1;
        setRuns(newRuns);
    };

    const fourHandles = () => {
        const newRuns = runs + 4;
        setRuns(newRuns);
    };

    const sixHandles = () => {
        const newRuns = runs + 6;
        const newSixs = sixs + 1;

        setSixs(newSixs);
        setRuns(newRuns);
    };

    const counterStyle = {
        border: '2px solid red',
        padding: '30px 100px',
        margin: '10px'
    }

    return (
        <div style={counterStyle}>
            {runs > 50 && <p>Your score 50+ now!!</p>}
            <h3>Your Six : {sixs}</h3>
            <h2>Count: {runs}</h2>
            <button onClick={singleHandles}>Single Run</button>
            <button onClick={fourHandles}>Four Run</button>
            <button onClick={sixHandles}>Six Run</button>
        </div>
    );
};