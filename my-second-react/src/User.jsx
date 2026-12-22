import './App.css';

export default function User({ user }) {
    const { name, phone, username, website } = user;
    return (
        <div className='card'>
            <h2>Name: {name}</h2>
            <h2>Phone: {phone}</h2>
            <h2>Username: {username}</h2>
            <h2> website: {website}</h2>
        </div>
    )
}