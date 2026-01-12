import { Button } from "./Button"
import { TaskType } from "./TodolistItem"


type Props = {
    id: TaskType["id"]
    title: string
    isDone: boolean
    deleteTask: (id: TaskType["id"]) => void
}

export const Task = (props: Props) => {
    return (
        <li>
            <input type="checkbox" checked={props.isDone} />
            <span>{props.title}</span>
            <Button title="x" onClick={() => props.deleteTask(props.id)} />
        </li>
    )
}