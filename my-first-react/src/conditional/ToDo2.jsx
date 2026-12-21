export default function ToDo2({ task, isDone, time = '30Min' }) {
    if (isDone) {
        return <h2>Done Task : {task} | Duration: {time}</h2>
    } else {
        return <h2>Pending Task : {task}</h2>
    }
}