import { use } from 'react';
import './App.css'

export default function Companies({ companiesPromise }) {
    const companies = use(companiesPromise);

    return <div>
        <h2>Comapnies: {companies.length}</h2>
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)'
        }}>
            {
                companies.map(company => <div className='card'> 
                <p>{company.name}</p> 
                <p>{company.address.city}</p> 
                <p>{company.company.name}</p> 
                </div>
                )
            }
        </div>
    </div>
}