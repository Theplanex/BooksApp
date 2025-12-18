import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

import { useBookForm } from '../../hooks/useBookForm';

export const BookFormPage = () => {
  const { form, loading, isEditMode, handleChange, handleSubmit } =
    useBookForm();

  return (
    <Container className="mt-4" style={{ maxWidth: 600 }}>
      <h3 className="mb-4">{isEditMode ? 'Editar Libro' : 'Crear Libro'}</h3>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Título</Form.Label>
          <Form.Control
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Autor</Form.Label>
          <Form.Control
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Año</Form.Label>
          <Form.Control
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>ISBN</Form.Label>
          <Form.Control
            name="isbn"
            value={form.isbn ?? ''}
            onChange={handleChange}
          />
        </Form.Group>

        <div className="d-flex justify-content-end gap-2">
          <Button variant="secondary" type="button">
            Cancelar
          </Button>

          <Button type="submit" variant="success" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
        </div>
      </Form>
    </Container>
  );
};
