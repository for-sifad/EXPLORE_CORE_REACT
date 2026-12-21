export default function ToDo4({task, isDone, time = 0}) {
    return isDone || <li>Not Done task : {task} | Time: {time}</li>
}