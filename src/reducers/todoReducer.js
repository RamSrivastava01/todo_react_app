export default function todoReducer(state, action) {
   if (action.type === "add_todo") {
      const todoText = action.payload.todoText;
      return [
         ...state,
         { id: state.length + 1, todoData: todoText, finished: false },
      ];
   } else if (action.type === "edit_todo") {
      const { id, todoText } = action.payload;
      return state.map((t) => (t.id === id ? { ...t, todoData: todoText } : t));
   } else if (action.type === "delete_todo") {
      const { id } = action.payload;
      return state.filter((t) => t.id !== id);
   } else if (action.type == "finish_todo") {
      const { id, isFinished } = action.payload;
      return state.map((t) => {
         return t.id == id ? { ...t, finished: isFinished } : t;
      });
   }
   return state;
}
