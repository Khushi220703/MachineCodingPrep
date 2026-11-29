import React, { useEffect, useState } from "react";

function Todo(){

    const [todo,setTodo] = useState<string>("");
    const [todoList,setTodoList] = useState<string[]>([]);

    useEffect(()=>{

         let savedTodos = JSON.parse(localStorage.getItem('todo') || '[]');

         setTodoList(savedTodos)

    },[])
   
    function addTodo():void{

        if(!todo.trim()) return;

        const updatedTodo = [...todoList,todo];

        localStorage.setItem("todo",JSON.stringify(updatedTodo));

        setTodoList(updatedTodo)

        setTodo('');


    }
    return (

        <>
           <div className="flex flex-col items-center justify-center mt-10">

            <div>
                 <input type="text" name="todo" id="todo"  placeholder="Please add task" onChange={e=>setTodo(e.target.value)}/>
                <button onClick={addTodo}>add</button>
            </div>
           
            <div className="todo-list bg-pink-500 w-90">

                <h3 className="bg-yellow-600">Todos</h3>
               <ul>
                 {
                    todoList.map((todo:string,index:number)=>{

                       return <li key={index} className="p-1">{todo}</li>
                    })
                 }
               </ul>
            </div>

            </div>
        </>
    )
}

export default Todo;