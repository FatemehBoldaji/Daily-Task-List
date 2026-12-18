import React, { useContext } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faPen, faTrash, faCalendarAlt, faTag } from '@fortawesome/free-solid-svg-icons'
import './TaskItems.css'
import { TaskContext } from "./TaskContext"
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DateObject from "react-date-object";


export const TaskItems = () => {
    const { tasksList, setTasksList, setEditableTask, taskFilter, categoryFilter} = useContext(TaskContext)

    const deleteTask = (id) => {
        setTasksList(tasksList.filter((task) => task.id !== id))
    }

    const toggleComplete = (id) => {
        setTasksList(tasksList.map((task) => 
            task.id === id ? { ...task, completed: !task.completed } : task
        ))
    };

    const today = new Date();
    today.setHours(0,0,0,0);

        const sortedTasks = [...tasksList].sort((a, b) => {
        if (!a.deadline && !b.deadline) return 0;
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        // تبدیل به Date برای مقایسه دقیق
        return new Date(a.deadline) - new Date(b.deadline);
    });

    const filteredTasks = sortedTasks.filter(task=>{
        const matchesFilter = 
            taskFilter === "active" ? !task.completed :
            taskFilter === "completed" ? task.completed : true;
        const matchesCategory = categoryFilter === "all" || task.category === categoryFilter;
        return matchesFilter && matchesCategory;
    });

    const isOverdue = (deadline) => {
        if (!deadline) return false;
        return new Date(deadline) < today;
    };

    // در بالای فایل TaskItems.js این خطوط را اضافه کن (اگر نیستند):


// ... و سپس تابع formatDate را با این جایگزین کن:
const formatDate = (dateValue) => {
    if (!dateValue) return "";
    try {
        const dateObj = new Date(dateValue);
        if (isNaN(dateObj.getTime())) return "";

        // تبدیل مستقیم تاریخ به شمسی با تنظیم دقیق تقویم
        const persianDate = new DateObject({
            date: dateObj,
            calendar: persian,
            locale: persian_fa
        });
        
        return persianDate.format("M/D");
    } catch (error) {
        console.error("Error formatting date:", error);
        return "";
    }
};

    return (
        <React.Fragment>
            {
                filteredTasks.length === 0 ? (
                    <p className="no-task-warning">No tasks yet !</p>
                ) : (
                    filteredTasks.map((task) =>
                    (
                        <div className="container" key={task.id} style={{ borderTop: task === filteredTasks[0] ? "none" : "" }}>
                            <div className="task-items">
                                <input className="task-item-checkbox" type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
                                <div className="task-content">
                                    <label className="task-item-title">{task.title}</label>
                                    <div className="task-meta">
                                        {task.deadline && (
                                            <span className={`task-deadline ${isOverdue(task.deadline) && !task.completed ? 'overdue' : ''}`}>
                                                <FontAwesomeIcon icon={faCalendarAlt} /> {formatDate(task.deadline)}
                                            </span>
                                        )}
                                        {task.category && (
                                            <span className="task-category">
                                                <FontAwesomeIcon icon={faTag} /> {task.category}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="task-icons">
                                <FontAwesomeIcon className="edit-icon" icon={faPen} onClick={() => setEditableTask(task)} />
                                <FontAwesomeIcon className="delete-icon" icon={faTrash} onClick={() => deleteTask(task.id)} />
                            </div>
                        </div>
                    )
                    )
                )
            }
        </React.Fragment>
    )
}