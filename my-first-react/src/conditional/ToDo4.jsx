export default function ToDo4({task, isDone, time = 0}) {
    return isDone ? 
    <li>Done: {task} | Time : {time}</li> : 
    <li>Not Done: {task}</li>
}