export interface CreateBookRequest {
  title: string;
  author: string;
  year: number;
  isbn?: string | null;
}
