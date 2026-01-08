import React, { useState, useEffect } from 'react'
import { TodoProvider } from './contexts';
import { useTodoContext } from './contexts';
import { Form, Item } from './components';


const App = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem("todos");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  //Add Task
  const addTodo = (todo) => {
    setTodos((prevTodos) => [{ id: Date.now(), ...todo }, ...prevTodos]);
  }
  //update
  const updateTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? { ...prevTodo, text: newText } : prevTodo))
    );
  }
  //delete task
  const deleteTodo = (id) => {
    setTodos((prev) => (prev.filter((prevtodo) => (prevtodo.id !== id))))
  }

  //toggle task
  const toggleTodo = (id) => {
    setTodos((prev) => (prev.map((prevTodo) => (prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo))))
  }

  //store todos in local storage
  useEffect(() => {
    try {
      const toStore = Array.isArray(todos) ? todos : [];
      localStorage.setItem('todos', JSON.stringify(toStore));
    } catch (err) {
      console.warn('Failed to serialize todos for localStorage', err);
    }
  }, [todos]);

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <Form />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (<Item key={todo.id} todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} updateTodo={updateTodo} />))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
