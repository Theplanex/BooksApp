import { createBrowserRouter, Navigate } from 'react-router-dom';
import { BooksPage } from '../assets/pages/BooksPage';
import { BookFormPage } from '../assets/pages/BookFormPage';
import { LayoutCustom } from '../layout/LayoutCustom';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <LayoutCustom />,
    children: [
      { path: '/', element: <Navigate to="/books" /> },
      { path: 'books', element: <BooksPage /> },
      { path: 'books/new', element: <BookFormPage /> },
      { path: 'books/:id/edit', element: <BookFormPage /> },
    ],
  },
]);
