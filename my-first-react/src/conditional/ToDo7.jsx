export default function ToDo2({ task, isDone, time = '30Min' }) {
    if (isDone) {
        return null;
    } else {
        return <h2>Pending Task : {task}</h2>
    }
}