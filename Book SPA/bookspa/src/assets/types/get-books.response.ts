export interface BookResponse {
  id: number;
  title: string;
  author: string;
  year: number;
  isbn?: string | null;
}
