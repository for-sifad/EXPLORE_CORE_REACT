import './App.css';

export default function Post({ post }) {
    const { id, title, body } = post;
    return (
        <div className='card'>
            <h2>No: {id}</h2>
            <h4>{title}</h4>
            <h2>{body}</h2>
        </div>
    )
}