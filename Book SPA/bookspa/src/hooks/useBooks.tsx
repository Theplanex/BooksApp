import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBooks } from '../assets/actions/get-books';
import type { BookResponse } from '../assets/types/get-books.response';
import { deleteBook } from '../assets/actions/delete-book';

export const useBooks = () => {
  const [books, setBooks] = useState<BookResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 🔹 Cargar libros
  useEffect(() => {
    const loadBooks = async () => {
      try {
        const data = await getAllBooks();
        setBooks(data);
      } catch {
        alert('Error al obtener los libros');
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  // 🔹 Editar
  const handleEdit = (book: BookResponse) => {
    navigate(`/books/${book.id}/edit`);
  };

  // 🔹 Eliminar
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      '¿Estás seguro de que deseas eliminar este libro?'
    );

    if (!confirmDelete) return;

    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch {
      alert('Error al eliminar el libro');
    }
  };

  return {
    books,
    loading,
    handleEdit,
    handleDelete,
  };
};
