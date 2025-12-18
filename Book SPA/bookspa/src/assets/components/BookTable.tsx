import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import type { BookResponse } from '../types/get-books.response';

interface Props {
  books: BookResponse[];
  onDelete?: (id: number) => void;
  onEdit?: (book: BookResponse) => void;
}

export const BookTable = ({ books, onDelete, onEdit }: Props) => {
  if (books.length === 0) {
    return <p className="text-muted">No hay libros disponibles</p>;
  }

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Título</th>
          <th>Autor</th>
          <th>Año</th>
          <th>ISBN</th>
          <th className="text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.year}</td>
            <td>{book.isbn ?? '-'}</td>

            <td className="text-center">
              {onEdit && (
                <Button
                  variant="primary"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(book)}
                >
                  Editar
                </Button>
              )}

              {onDelete && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(book.id)}
                >
                  Eliminar
                </Button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
