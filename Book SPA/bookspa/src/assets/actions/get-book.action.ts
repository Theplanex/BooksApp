import { bookApi } from '../api/books.api';
import type { BookResponse } from '../types/get-books.response';

export const getBookById = async (id: number): Promise<BookResponse> => {
  const { data } = await bookApi.get<BookResponse>(`/${id}`);
  return data;
};
