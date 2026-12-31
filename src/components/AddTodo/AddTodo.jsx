import React, { useContext, useState } from "react";
import TodoDispatchContext from "../../context/TodoDispatchContext.js";

function AddTodo() {
   const [inputText, setInputText] = useState("");
   const { dispatch } = useContext(TodoDispatchContext);
   return (
      <div>
         <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            type="text"
            placeholder="add your next Todo"
            className="border border-black rounded-s-md p-2 mx-1 selection:bg-purple-500 "
         />
         <button
            onClick={(e) => {
               if (inputText) {
                  dispatch({
                     type: "add_todo",
                     payload: { todoText: inputText },
                  });
                  setInputText("");
               }
            }}
            className="bg-purple-500 p-1.5 rounded px-2.5 cursor-pointer"
         >
            Add
         </button>
      </div>
   );
}

export default AddTodo;
