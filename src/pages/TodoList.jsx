import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function TodoList() {
  const { todos, removeTodo} = useContext(TodoContext);
  return (
    <section>
      {/* Page heading */}
      <h1 className="font-bold text-xl mb-8">My Todos</h1>

      {/* Display this when list is empty */}
      {todos.length === 0 && <p>You have no todos yet...</p>}

      {/* List of todos */}
      {todos.map((todo) => (
        <div className="border rounded-lg p-4 shadow-sm mb-4">
          {/* Card Header */}
          <div className="flex justify-between items-center">
            <h2>{todo.title}</h2>
            <button className="btn btn-ghost btn-square text-error">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="16px"
                viewBox="0 -960 960 960"
                width="16px"
                fill="currentColor"
              >
                <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
              </svg>
            </button>
          </div>
          {/* Card Body */}
          <p className="whitespace-pre-line mb-4">{todo.description}</p>

          {/* Task status */}
          {/* if true ? 'then do this' : 'then do that' */}
          {todo.completed ? (
            <div className="badge badge-success">Completed</div>
          ) : (
            <div className="badge badge-error">Not completed</div>
          )}
        </div>
      ))}
    </section>
  );
}

export default TodoList;
