import { bookApi } from '../api/books.api';

export const deleteBook = async (id: number): Promise<void> => {
  await bookApi.delete(`/${id}`);
};
