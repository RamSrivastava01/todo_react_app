# React Todo App

This project is a React Todo application built with React 19 and Vite. It demonstrates how a React application can use component composition, local state, Context, `useReducer`, dispatch actions, props, controlled inputs, list rendering, and immutable state updates.

## What has been implemented in the project

### Application structure

The application is divided into components:

- `App` is the main application component.
- `AddTodo` provides the input and Add button.
- `TodoList` reads the todo list and renders todo rows.
- `Todo` represents one todo and provides edit, delete, and checkbox UI.
- `TodoContext` shares the todo list through Context.
- `TodoDispatchContext` shares the reducer dispatch function through Context.
- `todoReducer` contains the state transition logic for todo actions.
- `main.jsx` mounts the React application into the HTML root element.

### Initial todo data

`App.jsx` defines an initial array of four todos. Each todo contains:

- `id`: a unique number used to identify the todo
- `todoData`: the text displayed for the todo
- `finished`: a boolean indicating whether the todo is finished

The initial list is passed to `useReducer` as its initial state.

### `useReducer` state management

`App` creates the main todo state with:

```jsx
const [list, dispatch] = useReducer(todoReducer, todos);
```

Here:

- `list` is the current todo array.
- `dispatch` is the function used to send actions to the reducer.
- `todoReducer` is the reducer function that calculates the next state.
- `todos` is the initial state.

The reducer receives the current state and an action object. It reads the action type and payload, then returns the next state.

### Dispatch actions

The components dispatch action objects to the reducer:

```jsx
dispatch({
   type: "add_todo",
   payload: { todoText: inputText },
});
```

The action object has:

- `type`: describes the operation to perform.
- `payload`: contains the data required by that operation.

The implemented action types are:

- `add_todo`: add a todo
- `edit_todo`: edit a todo's text
- `delete_todo`: delete a todo
- `finish_todo`: request a finished/unfinished update

The `dispatch` function does not update the UI directly. It sends the action to `todoReducer`, and the reducer returns the next state.

### Add todo

`AddTodo` has a local `inputText` state:

```jsx
const [inputText, setInputText] = useState("");
```

The input is controlled because its displayed value comes from `inputText`, and `onChange` updates `inputText`.

When Add is clicked:

1. The component checks whether `inputText` is truthy.
2. It dispatches an `add_todo` action.
3. The payload contains `todoText`.
4. The reducer creates a new todo object.
5. The reducer returns a new array containing the existing todos and the new todo.
6. `inputText` is cleared.

The reducer creates the new todo with:

- `id: state.length + 1`
- `todoData: todoText`
- `finished: false`

### Edit todo

Each `Todo` component has local edit state:

- `isEditing`: indicates whether edit mode is active
- `editedText`: stores the text currently being edited

When Edit is clicked for the first time:

1. `editedText` is filled with the current todo text.
2. `isEditing` becomes `true`.
3. The normal todo text is replaced by a controlled text input.

When Save is clicked:

1. The component checks whether `editedText.trim()` is not empty.
2. It dispatches an `edit_todo` action with the todo `id` and new text.
3. The reducer maps over the current todo array.
4. The todo with the matching `id` receives a new object with updated `todoData`.
5. Other todos remain unchanged.
6. Edit mode is closed.

### Delete todo

The Delete button dispatches a `delete_todo` action with the todo `id`.

The reducer:

1. Reads the `id` from the action payload.
2. Filters the current todo array.
3. Keeps todos whose `id` is different from the deleted id.
4. Returns the filtered array.

### Checkbox and finish state

Each todo checkbox uses `isFinished` as its checked value.

When the checkbox changes, `Todo` dispatches:

```jsx
{
   type: "finish_todo",
   payload: {
      id,
      isFinished: e.target.checked,
   },
}
```

The checkbox UI dispatches this action, but the current `finish_todo` branch in `todoReducer` is incomplete. It expects `action.payload.todo`, while the dispatched payload contains `id` and `isFinished`. The reducer branch also creates a `map` callback without returning a todo and does not return the updated array.

Therefore, the checkbox dispatch is implemented, but the finished state update currently does not complete.

### Context

The project uses two Contexts:

- `TodoContext` shares the current todo list.
- `TodoDispatchContext` shares the reducer dispatch function.

`App` provides both values:

```jsx
<TodoContext.Provider value={{ list }}>
   <TodoDispatchContext.Provider value={{ dispatch }}>
      {/* application components */}
   </TodoDispatchContext.Provider>
</TodoContext.Provider>
```

`TodoList` reads `list` from `TodoContext`.

`AddTodo` and `Todo` read `dispatch` from `TodoDispatchContext`.

Context transports shared values through the component tree without passing `list` and `dispatch` through every component as props.

### Props

`TodoList` maps each todo object into a `Todo` component and passes:

- `todoData`
- `id`
- `isFinished`

The `key` prop is set to `todo.id`, allowing React to identify each todo row when the list changes.

`Todo` receives these values as props and uses them to render the todo and dispatch actions.

### List rendering

`TodoList` reads the todo array from Context and uses `map`:

```jsx
list.map((todo) => (
   <Todo
      todoData={todo.todoData}
      id={todo.id}
      key={todo.id}
      isFinished={todo.finished}
   />
))
```

Each array element becomes one `Todo` component.

### Controlled inputs

The project uses controlled inputs in two places:

- `AddTodo` controls the add input through `inputText`.
- `Todo` controls the edit input through `editedText`.

The input's `value` comes from React state, and `onChange` updates that state. React therefore controls the displayed input value.

### Conditional rendering

`Todo` uses `isEditing` to choose what to render:

- When `isEditing` is `false`, it renders the todo text.
- When `isEditing` is `true`, it renders the edit input.

The Edit button text also changes between `Edit` and `Save`.

### Immutable updates

The implemented reducer actions use immutable update patterns:

- Add uses a spread array: `[...state, newTodo]`
- Edit uses `map` and creates a new todo object for the matching id
- Delete uses `filter` to create a new array
- Unknown actions return the existing state

The existing state is not directly modified. A new array or object is returned when the state changes.

### Component-local state

The project uses `useState` for state that belongs to one component:

- `AddTodo` stores `inputText`.
- `Todo` stores `isEditing`.
- `Todo` stores `editedText`.

The shared todo list is handled by `useReducer` in `App`, while component-specific interaction state remains local.

### Event handling

The project uses React event handlers:

- `onChange` updates controlled input state.
- `onChange` on the checkbox dispatches a finish action.
- `onClick` on Add dispatches an add action.
- `onClick` on Edit/Save changes edit mode or dispatches an edit action.
- `onClick` on Delete dispatches a delete action.

## How the implemented data flow works

1. `App` initializes `list` with `useReducer(todoReducer, todos)`.
2. `App` provides `list` through `TodoContext`.
3. `App` provides `dispatch` through `TodoDispatchContext`.
4. `TodoList` reads `list`.
5. `TodoList` maps each todo to a `Todo` component.
6. `Todo` receives todo data through props.
7. `AddTodo` and `Todo` read `dispatch` from Context.
8. A UI event dispatches an action object.
9. `todoReducer` receives the current state and action.
10. The reducer returns the next state.
11. React re-renders components that use the changed state or Context value.

This is a one-way flow: UI events dispatch actions, the reducer calculates state, and React renders the result.

## Concepts that become stronger after making this project

### Component composition

The project separates the UI into `App`, `AddTodo`, `TodoList`, and `Todo`. This strengthens the ability to decide which component should own a responsibility and how components should be composed.

### Props and one-way data flow

Passing `todoData`, `id`, and `isFinished` from `TodoList` to `Todo` strengthens understanding of parent-to-child props and one-way data flow.

### Local state with `useState`

The input text, edit mode, and edited text use local state. This strengthens understanding of when state belongs to a component and when it should be shared.

### Controlled inputs

The add and edit inputs strengthen understanding of React-controlled form values, `value`, and `onChange`.

### Context

The two Contexts strengthen understanding of shared values, Providers, `useContext`, and the difference between Context and state creation.

### `useReducer`

`App` uses `useReducer` to manage the shared todo array. This strengthens understanding of:

- reducer state
- dispatch
- initial state
- reducer functions
- action objects
- state transitions
- returning the next state

### Dispatch and action design

The project strengthens understanding of dispatching actions with `type` and `payload`, and of designing action objects that contain all information needed by the reducer.

### Immutable state updates

Add, edit, and delete strengthen understanding of:

- spread syntax
- `map`
- `filter`
- creating new objects
- creating new arrays
- avoiding direct mutation

### List rendering and keys

`TodoList` strengthens understanding of `map`, rendering arrays of components, and using a stable unique `key`.

### Conditional rendering

The edit mode strengthens understanding of rendering different UI based on state.

### Event handling

Buttons, inputs, and checkboxes strengthen understanding of React event handlers and reading values from event objects.

### State and UI synchronization

Controlled inputs and checked values strengthen understanding of how UI values should stay synchronized with React state.

### Debugging data flow

The incomplete `finish_todo` reducer branch strengthens understanding of how to trace a data flow from:

1. checkbox event
2. dispatched payload
3. reducer action
4. reducer state update
5. rendered checkbox state

This project therefore strengthens both React fundamentals and the ability to follow state changes across multiple components.
