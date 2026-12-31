import { useContext, useState } from "react";
import TodoContext from "../../context/TodoContext.js";
import TodoDispatchContext from "../../context/TodoDispatchContext.js";

function Todo({ todoData, isFinished, id }) {
   const { list, setList } = useContext(TodoContext);
   const [isEditing, setIsEditing] = useState(false);
   const [editedText, setEditedText] = useState("");

   const { dispatch } = useContext(TodoDispatchContext);
   function toggleFinished(e) {
      setList((prevState) => {
         return prevState.map((todo) => {
            return todo.id == id
               ? { ...todo, finished: e.target.checked }
               : todo;
         });
      });
   }

   function handleEditing(e, id) {
      if (isEditing) {
         if (!editedText.trim()) return;
         dispatch({
            type: "edit_todo",
            payload: { id, todoText: editedText },
         });
      } else {
         setEditedText(todoData);
      }
      setIsEditing(!isEditing);
   }

   function handleDelete() {
      setList((prevState) => {
         return prevState.filter((todo) => {
            return todo.id != id;
         });
      });
   }
   return (
      <div className="flex items-center justify-between gap-4 border border-amber-400 rounded-lg px-4 py-2 bg-amber-300/40">
         <div className="flex items-center gap-3 min-w-0 flex-1">
            <input
               checked={isFinished}
               onChange={(e) =>
                  dispatch({
                     type: "finish_todo",
                     payload: {
                        id,
                        isFinished: e.target.checked,
                     },
                  })
               }
               type="checkbox"
               className="w-5 h-5 accent-black rounded cursor-pointer shrink-0"
            />
            <span className="truncate">
               {isEditing ? (
                  <input
                     className="border border-black w-full p-1"
                     type="text"
                     placeholder="Enter text to Edit"
                     onChange={(e) => setEditedText(e.target.value)}
                     value={editedText}
                  />
               ) : (
                  todoData
               )}
            </span>
         </div>

         <div className="flex items-center gap-2 shrink-0">
            <button
               onClick={(e) => handleEditing(e, id)}
               className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 active:scale-95 transition shrink-0"
            >
               {isEditing ? "Save" : "Edit"}
            </button>
            <button
               className="inline-flex cursor-pointer items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 active:scale-95 transition shrink-0"
               onClick={() =>
                  dispatch({ type: "delete_todo", payload: { todoData, id } })
               }
            >
               Delete
            </button>
         </div>
      </div>
   );
}

export default Todo;
