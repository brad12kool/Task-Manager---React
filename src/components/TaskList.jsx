import TaskItem from "./TaskItem";

import "./../styles/TaskList.css";

export default function TaskList({

    tasks,

    onToggle,

    onDelete

}){

    if(tasks.length===0){

        return(

            <div className="empty">

                🎉 Nothing here.

                Add your first task!

            </div>

        );

    }

    return(

        <div className="task-list">

            {

                tasks.map(task=>

                    <TaskItem

                        key={task.id}

                        task={task}

                        onToggle={onToggle}

                        onDelete={onDelete}

                    />

                )

            }

        </div>

    );

}