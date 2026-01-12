import { ChangeEvent, KeyboardEvent, useState } from "react"
import { FilterValuesType } from "./App"
import { Button } from "./Button"
import { Task } from "./Task"
import { getTasksForRender } from "./utils"

type Props = {
    title: string
    tasks: TaskType[]
    deleteTask: (taskId: TaskType["id"]) => void
    createTask: (title: TaskType["title"]) => void
}

export type TaskType = {
    id: string
    title: string
    isDone: boolean
}

export const TodolistItem = ({
    title,
    tasks,
    deleteTask,
    createTask
}: Props) => {

    const [taskTitle, setTaskTitle] = useState("")
    const [filter, setFilter] = useState<FilterValuesType>("all")

    const tasksForRender = getTasksForRender(tasks, filter)

    const changeTodolistFilter = (filter: FilterValuesType) => {
        setFilter(filter)
    }
    const createTaskOnClickHandler = () => {
        createTask(taskTitle)
        setTaskTitle("")
    }
    const createTaskOnKeyDownHandler = (e: KeyboardEvent<HTMLInputElement>) =>
        e.key === "Enter" && createTaskOnClickHandler()
    const setTaskTitleOnChangeHandler = (e: ChangeEvent<HTMLInputElement>) =>
        setTaskTitle(e.currentTarget.value)
    const changeFilterAllOnClickHandler = () => changeTodolistFilter("all")
    const changeFilterActiveOnClickHandler = () => changeTodolistFilter("active")
    const changeFilterCompletedOnClickHandler = () => changeTodolistFilter("completed")

    const minTaskTitleLength = 3
    const maxTaskTitleLength = 10

    const isMinTaskTitleNotValid = taskTitle.length < minTaskTitleLength
    const isMaxTaskTitleNotValid = taskTitle.length > maxTaskTitleLength
    const isTaskTitleValid = !isMinTaskTitleNotValid && !isMaxTaskTitleNotValid

    let userMessage: React.ReactNode | null = null
    if (!!taskTitle.length && isMinTaskTitleNotValid) {
        userMessage = <div>Title must be more then {minTaskTitleLength} charters</div>
    }
    if (isTaskTitleValid) {
        userMessage = <div>Max title length is {maxTaskTitleLength} charters</div>
    }
    if (isMaxTaskTitleNotValid) {
        userMessage = <div style={{ color: "red" }}>Max title length is {maxTaskTitleLength} charters</div>
    }


    const tasksList = tasksForRender.length === 0
        ? <span>Your tasks list is empty</span>
        : <ul>
            {tasksForRender.map((t: TaskType) => <Task
                key={t.id}
                id={t.id}
                title={t.title}
                isDone={t.isDone}
                deleteTask={deleteTask}
            />)}
        </ul>

    return (
        <div>
            <h3>{title}</h3>
            <div>
                <input
                    placeholder={"Title must be more then 3 charters"}
                    value={taskTitle}
                    onChange={setTaskTitleOnChangeHandler}
                    onKeyDown={createTaskOnKeyDownHandler}
                />
                <Button
                    disabled={isMinTaskTitleNotValid || isMaxTaskTitleNotValid}
                    title="+"
                    onClick={createTaskOnClickHandler} />
                {userMessage}
            </div>
            {tasksList}
            <div>
                <Button title="All" onClick={changeFilterAllOnClickHandler} />
                <Button title="Active" onClick={changeFilterActiveOnClickHandler} />
                <Button title="Completed" onClick={changeFilterCompletedOnClickHandler} />
            </div>
        </div>
    )
}