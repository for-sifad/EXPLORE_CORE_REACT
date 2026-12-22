import './App.css'
import { useEffect, useState } from "react"

export default function Albams() {
    const [albams, setAlbams] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/albums')
        .then((res) => res.json())
        .then((data) => setAlbams(data))
    }, []);

    return <div>
        <h2>PAlbams: {albams.length}</h2>
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)'
        }}>
            {
                albams.map(albam => <h4 className="card">{albam.title}</h4>)
            }
        </div>
    </div>
}