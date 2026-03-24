// export default function ToDo({task, isDone}){
//     return(
//         <li>task: {task}{isDone}</li>
//     )
// }


// export default function ToDo({task, isDone}){
//         if(isDone){
//             return <li> Done: {task}</li>
//         }
// }

export default function ToDo({task, isDone, time=0}){
    return isDone ? <li>Done: {task} time: {time}</li> : <li>Not Done: {task}</li>
}