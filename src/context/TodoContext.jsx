import { createContext, useState } from 'react';
import useLocalStorage from 'use-local-storage';

export const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  // const [todos, setTodos] = useState([])
  const [todos, setTodos] = useLocalStorage('todos', []);

  const addTodo = (value) => {
    setTodos((prev) => [...prev, value]);
  };

  // Function removeTodo()

  return (
    <TodoContext.Provider value={{ todos, addTodo }}>
      {children}
    </TodoContext.Provider>
  );
}
