import React, { useContext, useEffect, useState } from "react"
import './AddTask.css'
import { TaskContext } from "./TaskContext"
import { toast } from 'react-toastify'
import DatePicker from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"

export const AddTask = () => {

    const [newTask, setNewTask] = useState("")
    const [deadline, setDeadline] = useState("")
    const [category, setCategory] = useState("")
    const [isShow, setIsShow] = useState(false)
    const { tasksList, setTasksList, editableTask, setEditableTask } = useContext(TaskContext)


    const handleTasks = (newTask) => {

        const task = newTask.trim();
        if (!task) {
            toast.warning("Task cannot be empty");
            return
        }

        const isDuplicate = tasksList.some(t => t.title === task && t.id !== editableTask?.id)
        if (isDuplicate) {
            toast.error("Task already exists!");
            return
        }

        const deadlineValue = deadline || null;

        if (editableTask !== null) {
            setTasksList(prev => (prev.map(t => (t.id === editableTask.id ? {...t, title: task, deadline: deadlineValue, category: category.trim()} : t))))
            toast.success("Task edited!")
            setEditableTask(null)
            setIsShow(!isShow)
            setNewTask("")
            setDeadline("")
            setCategory("")
            return
        }

        const newItem = {
            id: Date.now(),
            title: task,
            completed: false,
            deadline: deadlineValue,
            category: category.trim() || "General"
        };
        setTasksList([...tasksList, newItem])
        toast.success("Task added!");
        setNewTask("")
        setDeadline("")
        setCategory("")
    }

    useEffect(() => {
        if (editableTask !== null) {
            setNewTask(editableTask.title)
            setDeadline(editableTask.deadline || "")
            setCategory(editableTask.category || "")
            setIsShow(true)
        }
        else {
            setNewTask("")
            setDeadline("")
            setCategory("")
        }
    }, [editableTask])

    const showToggle = ()=>{
        setIsShow(!isShow)
        if(editableTask !== null & !isShow){
            setNewTask("")
            setDeadline("")
            setCategory("")
            setEditableTask(null)
        }
    }

    return (
        <div className="add-task">
            {isShow && (
                <div className="add-task-form">
                    <div className="add-task-row-top">
                        <input className="add-task-input" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Enter your task" />
                        <button className="add-task-btn" onClick={() => handleTasks(newTask)}>{editableTask ? "Edit" : "Add"}</button>
                        <button className="add-task-btn toggle-btn-close" onClick={() => showToggle()}>Close</button>
                    </div>
                    <div className="add-task-row-bottom">
                        {/* جایگزینی input date با DatePicker شمسی */}
                        <DatePicker
    value={deadline ? new Date(deadline) : null}
    onChange={(dateObject) => {
        setDeadline(dateObject ? dateObject.toDate().getTime() : "");
    }}
    calendar={persian}
    locale={persian_fa}
    calendarPosition="bottom-right"
    inputClass="add-task-input small"
    placeholder="Deadline"
/>
                        <input className="add-task-input small" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
                    </div>
                </div>
            )}
            {!isShow && (
                <button className="add-task-btn toggle-btn" onClick={() => showToggle()}>Add Task</button>
            )}
        </div>
    )
}