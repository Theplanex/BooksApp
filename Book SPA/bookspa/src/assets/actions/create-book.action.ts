import { bookApi } from '../api/books.api';
import type { CreateBookRequest } from '../types/create-book.request';
import type { BookResponse } from '../types/get-books.response';
import axios from 'axios';

export const createBook = async (
  book: CreateBookRequest
): Promise<BookResponse> => {
  try {
    const { data } = await bookApi.post<BookResponse>('/', book);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      console.log(status);

      if (status === 409 && message) {
        throw new Error(message);
      }

      if (status === 400) {
        throw new Error('Datos inválidos');
      }
    }
    throw new Error('Error al crear el libro');
  }
};
