import { useContext } from 'react'
import './TaskFilter.css'
import { TaskContext} from './TaskContext'

export const TaskFilter =()=>{

    const {setTaskFilter, tasksList, categoryFilter, setCategoryFilter} = useContext(TaskContext)

    const categories = ["all", ...new Set(tasksList.map(t => t.category).filter(Boolean))];

    return(
        <>
            <div className="filter-container">
                <button className='all-btn' onClick={()=>setTaskFilter("all")}>All</button>
                <button className='active-btn' onClick={()=>setTaskFilter("active")}>Active</button>
                <button className='completed-btn' onClick={()=>setTaskFilter("completed")}>Completed</button>
            </div>
            {categories.length > 1 && (
                <div className="filter-container category-filter">
                    {categories.map(cat => (
                        <button 
                            key={cat}
                            className={categoryFilter === cat ? 'category-active' : ''}
                            onClick={()=>setCategoryFilter(cat)}
                        >
                            {cat === "all" ? "All Categories" : cat}
                        </button>
                    ))}
                </div>
            )}
        </>
    )
}