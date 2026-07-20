import { useMemo, useState } from "react";

import "./App.css";

import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import FilterTabs from "./components/FilterTabs";
import TaskList from "./components/TaskList";
import StatsFooter from "./components/StatsFooter";

export default function App() {

    const [tasks, setTasks] = useState([
        {
            id:1,
            text:"Wire up authentication",
            priority:"HIGH",
            done:false,
            createdAt:new Date(),
            completedAt:null
        },
        {
            id:2,
            text:"Finish UI redesign",
            priority:"MED",
            done:true,
            createdAt:new Date(),
            completedAt:new Date()
        }
    ]);

    const [filter,setFilter]=useState("ALL");

    function addTask(text,priority){

        setTasks(prev=>[
            ...prev,
            {
                id:Date.now(),
                text,
                priority,
                done:false,
                createdAt:new Date(),
                completedAt:null
            }
        ]);

    }

    function toggleTask(id){

        setTasks(prev=>

            prev.map(task=>

                task.id===id
                ?{
                    ...task,
                    done:!task.done,
                    completedAt:!task.done
                        ?new Date()
                        :null
                }
                :task

            )

        );

    }

    function deleteTask(id){

        setTasks(prev=>prev.filter(task=>task.id!==id));

    }

    const counts=useMemo(()=>{

        return{

            all:tasks.length,

            active:tasks.filter(task=>!task.done).length,

            done:tasks.filter(task=>task.done).length

        };

    },[tasks]);

    const visibleTasks=useMemo(()=>{

        switch(filter){

            case "ACTIVE":
                return tasks.filter(task=>!task.done);

            case "DONE":
                return tasks.filter(task=>task.done);

            default:
                return tasks;

        }

    },[tasks,filter]);

    return(

        <div className="app">

            <div className="container">

                <Header
                    total={counts.all}
                    active={counts.active}
                />

                <TaskInput
                    onAdd={addTask}
                />

                <FilterTabs
                    filter={filter}
                    setFilter={setFilter}
                    counts={counts}
                />

                <TaskList
                    tasks={visibleTasks}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                />

                <StatsFooter
                    counts={counts}
                />

            </div>

        </div>

    );

}