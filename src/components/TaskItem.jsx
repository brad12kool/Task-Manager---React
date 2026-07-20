import { Trash2, Check } from "lucide-react";

import "./../styles/TaskItem.css";

import formatTime from "../utils/formatTime";
import { PRIORITY_COLORS } from "../utils/constants";

export default function TaskItem({

    task,

    onToggle,

    onDelete

}){

    return(

        <div className={`task-card ${task.done ? "completed" : ""}`}>

            <button

                className="check-btn"

                onClick={()=>onToggle(task.id)}

            >

                {

                    task.done &&
                    <Check size={16} strokeWidth={3}/>

                }

            </button>

            <div className="task-content">

                <h3>

                    {task.text}

                </h3>

                <p>

                    {

                        task.done
                        ? `Completed ${formatTime(task.completedAt)}`
                        : `Created ${formatTime(task.createdAt)}`

                    }

                </p>

            </div>

            <div
                className="priority"

                style={{

                    background:PRIORITY_COLORS[task.priority]

                }}

            >

                {task.priority}

            </div>

            <button

                className="delete-btn"

                onClick={()=>onDelete(task.id)}

            >

                <Trash2 size={18}/>

            </button>

        </div>

    );

}