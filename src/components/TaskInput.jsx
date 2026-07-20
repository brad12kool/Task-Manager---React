import { useState } from "react";

import { Plus } from "lucide-react";

import "./../styles/TaskInput.css";

import { PRIORITIES } from "../utils/constants";

export default function TaskInput({ onAdd }) {

    const [text,setText]=useState("");

    const [priority,setPriority]=useState("MED");

    function submit(){

        if(text.trim()==="") return;

        onAdd(text,priority);

        setText("");

    }

    function cyclePriority(){

        const index=PRIORITIES.indexOf(priority);

        setPriority(
            PRIORITIES[(index+1)%PRIORITIES.length]
        );

    }

    return(

        <div className="task-input">

            <input

                placeholder="What do you need to accomplish?"

                value={text}

                onChange={(e)=>setText(e.target.value)}

                onKeyDown={(e)=>e.key==="Enter"&&submit()}

            />

            <button
                className="priority-btn"
                onClick={cyclePriority}
            >
                {priority}
            </button>

            <button
                className="add-btn"
                onClick={submit}
            >

                <Plus size={20}/>

            </button>

        </div>

    );

}