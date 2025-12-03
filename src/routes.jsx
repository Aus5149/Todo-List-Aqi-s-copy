// import createBrowserRouter
import { createBrowserRouter } from 'react-router';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import TodoList from './pages/TodoList';

// Create all routes for our app
const router = createBrowserRouter([
  {
    path: '/',
    /* 
      element:
      - We use "element" when we want to give React Router actual JSX.
      - Here, <Layout /> is a JSX element.
      - React Router will render this layout and place child routes inside <Outlet />.
    */
    element: <Layout />,
    children: [
      {
        path: '/',
        Component: Home,
      },
      {
        path: '/add',
        Component: TodoList,
      },
      {
        path: '*',
        Component: ErrorPage,
      },
    ],
  },
]);

export default router;
