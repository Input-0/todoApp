import React from "react";
import InputTodo from "./InputTodo";
import Todolist from "./Todolist";

const TodoCard = () => {
  return  (
    <div>
        <InputTodo/>
        <Todolist/>
    </div>
  );
};

export default TodoCard;
