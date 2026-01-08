import { createContext ,useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            text: "Learn React",
            completed: false,
        }
    ],
    addTodo : (todo) => {},
    toggleTodo : (id) => {},
    deleteTodo : (id) => {},
    updateTodo : (id, newText) => {},
})

export const useTodoContext = () => useContext(TodoContext);

export const TodoProvider = TodoContext.Provider;