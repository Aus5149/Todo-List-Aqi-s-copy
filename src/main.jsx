// Import the function that allows React to create and manage the app root
import { createRoot } from 'react-dom/client';

// RouterProvider allows React Router to control the page navigation
import { RouterProvider } from 'react-router/dom';

// Global CSS styles for your app
import './styles/styles.css';

// Import all your routes (pages, layouts, etc.)
import router from './routes.jsx';

// Import our global TodoProvider (Context for todos)
// Putting it here makes the todo list available across ALL pages.
import { TodoProvider } from './context/TodoContext';

/**
 * Find the <div id="root"></div> in index.html
 * and tell React to take control of it.
 */
createRoot(document.getElementById('root')).render(
  <TodoProvider>
    <RouterProvider router={router} />
  </TodoProvider>
);
