import { useReducer, useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo/AddTodo.jsx";
import TodoList from "./components/TodoList/TodoList.jsx";
import TodoContext from "./context/TodoContext.js";
import todoReducer from "./reducers/todoReducer.js";
import TodoDispatchContext from "./context/TodoDispatchContext.js";
const todos = [
   { id: 1, todoData: "Buy groceries from the market", finished: true },
   {
      id: 2,
      todoData: "Complete the React project assignment",
      finished: false,
   },
   { id: 3, todoData: "Go to the gym for a 1-hour workout", finished: false },
   { id: 4, todoData: "Read 20 pages of a book", finished: false },
];

function App() {
   const [list, dispatch] = useReducer(todoReducer, todos);

   // const [list, setList] = useState(todos);
   return (
      <TodoContext.Provider value={{ list }}>
         <TodoDispatchContext.Provider value={{ dispatch }}>
            <div className="flex flex-col bg-amber-300 items-center justify-center h-screen text-2xl">
               <h1>Todo app</h1>
               <AddTodo />
               <TodoList />
            </div>
         </TodoDispatchContext.Provider>
      </TodoContext.Provider>
   );
}

export default App;
