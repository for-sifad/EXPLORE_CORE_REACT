export default function ToDo2({ task, isDone, time }) {
    let listItem;
    const displayTime = time ? time : 100;

    if (isDone) {
        listItem = <li>Done: {task} | Time: {displayTime}</li>;
    } else {
        listItem = <li>Pending Task : {task}</li>
    }
    return listItem;
}