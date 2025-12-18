import { BookTable } from '../components/BookTable';
import { useBooks } from '../../hooks/useBooks';

export const BooksPage = () => {
  const { books, loading, handleEdit, handleDelete } = useBooks();

  if (loading) return <p>Cargando...</p>;

  return (
    <BookTable books={books} onEdit={handleEdit} onDelete={handleDelete} />
  );
};
