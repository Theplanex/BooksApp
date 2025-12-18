import { bookApi } from '../api/books.api';
import type { BookResponse } from '../types/get-books.response';

export const getAllBooks = async () => {
  const { data } = await bookApi.get<BookResponse[]>('/');

  return data;
};
