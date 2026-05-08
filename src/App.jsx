import { createContext, useState } from "react"
import TodoCard from "./TodoCard"


export let todoContext = createContext()

let App = () => {
  let [todo,setTodo] = useState([])

  let addTodo = (data) => {
    let ob = {
      id:Date.now(),
      todo:data,
      isCompleted:false
    }

    setTodo([...todo,ob])
  }

  

  let updateTodo = (id,data) => {
    console.log(data);
    
    let updatedTodo = todo.map((val) => val.id == id?{...val,todo:data}:val)

    setTodo(updatedTodo)

  }
  return(
    <todoContext.Provider value={{todo,addTodo,updateTodo}}>
      <div>
      <TodoCard/>
    </div>
    </todoContext.Provider>
  )

}

export default App