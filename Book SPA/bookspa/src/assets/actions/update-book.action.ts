import axios from 'axios';
import { bookApi } from '../api/books.api';
import type { CreateBookRequest } from '../types/create-book.request';

export const updateBook = async (
  id: number,
  book: CreateBookRequest
): Promise<void> => {
  try {
    await bookApi.put(`/${id}`, book);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      if (status === 409 && message) {
        throw new Error(message);
      }

      if (status === 400) {
        throw new Error('Datos inválidos');
      }
    }

    throw new Error('Error al actualizar el libro');
  }
};
