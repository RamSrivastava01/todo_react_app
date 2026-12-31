import { useContext, useState } from "react";
import Todo from "../Todo/Todo.jsx";

import TodoContext from "../../context/TodoContext.js";

function TodoList() {
   const { list } = useContext(TodoContext);
   console.log({ list });

   return (
      <div>
         {list.length >= 0 &&
            list.map((todo) => (
               <Todo
                  todoData={todo.todoData}
                  id={todo.id}
                  key={todo.id}
                  isFinished={todo.finished}
               />
            ))}
      </div>
   );
}

export default TodoList;
