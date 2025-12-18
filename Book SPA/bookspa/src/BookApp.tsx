import 'bootstrap/dist/css/bootstrap.min.css';
import { appRouter } from './router/app.router';
import { RouterProvider } from 'react-router-dom';

export const BookApp = () => {
  return <RouterProvider router={appRouter} />;
};
