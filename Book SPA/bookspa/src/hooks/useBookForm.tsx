import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { CreateBookRequest } from '../assets/types/create-book.request';
import { getBookById } from '../assets/actions/get-book.action';
import { updateBook } from '../assets/actions/update-book.action';
import { createBook } from '../assets/actions/create-book.action';

export const useBookForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const isEditMode = !!id;

  const [form, setForm] = useState<CreateBookRequest>({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    isbn: '',
  });

  const [loading, setLoading] = useState(false);

  // 🔹 Cargar libro si es edición
  useEffect(() => {
    if (!isEditMode) return;

    const loadBook = async () => {
      try {
        const book = await getBookById(Number(id));

        setForm({
          title: book.title,
          author: book.author,
          year: book.year,
          isbn: book.isbn ?? '',
        });
      } catch {
        alert('No se pudo cargar el libro');
        navigate('/books');
      }
    };

    loadBook();
  }, [id, isEditMode, navigate]);

  // 🔹 Manejo de inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === 'year' ? Number(value) : value,
    }));
  };

  // 🔹 Submit (CREATE / UPDATE)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload: CreateBookRequest = {
        ...form,
        isbn: (form.isbn ?? '').trim() === '' ? null : form.isbn,
      };

      if (isEditMode) {
        await updateBook(Number(id), payload);
        alert('Libro actualizado correctamente');
      } else {
        await createBook(payload);
        alert('Libro creado correctamente');
      }

      navigate('/books');
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    loading,
    isEditMode,
    handleChange,
    handleSubmit,
  };
};
