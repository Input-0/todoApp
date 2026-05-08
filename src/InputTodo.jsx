import React, { useState,useContext } from "react";
import { todoContext } from "./App";

const InputTodo = () => {
    let [input, setInput] = useState("")
    let {addTodo} = useContext(todoContext)
    const handleSubmit = (e) =>{
        console.log("input renedered");
        
        e.preventDefault()
        addTodo(input)
        setInput("")

    }
    return (
        <div>
            <form onSubmit={handleSubmit} >
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                <button type="submit">Add Todo</button>
            </form>
        </div>
    );
};

export default InputTodo;
