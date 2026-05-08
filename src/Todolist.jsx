import {useContext,useState} from "react";
import { todoContext } from "./App";
const Todolist = () => {
let {todo,updateTodo} = useContext(todoContext)
let [single,setSingle] = useState(null)

let callTheEditor = (id,data) =>{
    setSingle({id,data})
    
    
  }
  function updateTodos(){
    updateTodo(single.id,single.data)
    console.log(single.data);
    
    setSingle(null)

}


  return (
    <div>

<ul>
  {
    todo.length ? (
      todo.map((val) => (
        <>

          {
            single && single.id === val.id ? (

              <>
                <input
                  type="text"
                  value={single.data}
                  onChange={(e) =>
                    setSingle({
                      ...single,
                      data: e.target.value
                    })
                  }
                />

                <button onClick={updateTodos}>
                  update
                </button>
              </>

            ) : (

              <>
                <li key={val.id}>{val.todo}</li>

                <button
                  onClick={() =>
                    callTheEditor(val.id, val.todo)
                  }
                >
                  edit
                </button>
              </>

            )
          }
          </>

        
      ))
    ) : (
      <h2>no todos.....</h2>
    )
  }
</ul>
        
    </div>

  )
};

export default Todolist;
