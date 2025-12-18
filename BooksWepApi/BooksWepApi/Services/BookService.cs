using BooksWepApi.DTOs;
using BooksWepApi.Models;
using BooksWepApi.Persistence;
using Microsoft.EntityFrameworkCore;

namespace BooksWepApi.Services
{
    public class BookService
    {
        private readonly BookContext _context;

        public BookService(BookContext context)
        {
            _context = context;
        }

        public async Task<List<BookResponseDto>> GetAllAsync()
        {
            return await _context.Books
                .AsNoTracking()
                .Where(b => b.IsActive)
                .Select(b => new BookResponseDto
                {
                    Id = b.Id,
                    Title = b.Title,
                    Author = b.Author,
                    Year = b.Year,
                    Isbn = b.Isbn
                })
                .ToListAsync();
        }

        public async Task<BookResponseDto?> GetByIdAsync(int id)
        {
            if (id <= 0)
                return null;

            return await _context.Books
                .AsNoTracking()
                .Where(b => b.Id == id && b.IsActive)
                .Select(b => new BookResponseDto
                {
                Id = b.Id,
                Title = b.Title,
                Author = b.Author,
                Year = b.Year,
                Isbn = b.Isbn
                })
                .FirstOrDefaultAsync();
        }

        public async Task<BookResponseDto> CreateAsync(CreateBookDto dto)
        {
            if (await IsIsbnDuplicatedAsync(dto.Isbn))
                throw new InvalidOperationException("Ya existe un libro activo con el mismo ISBN.");

            var book = new Book
            {
                Title = dto.Title,
                Author = dto.Author,
                Year = dto.Year,
                Isbn = dto.Isbn,
                IsActive = true
            };

            _context.Books.Add(book);
            await _context.SaveChangesAsync();

            return new BookResponseDto
            {
                Id = book.Id,
                Title = book.Title,
                Author = book.Author,
                Year = book.Year,
                Isbn = book.Isbn
            };
        }

        public async Task<bool> UpdateAsync(UpdateBookDto dto,int id)
        {

            if (await IsIsbnDuplicatedAsync(dto.Isbn, id))
                throw new InvalidOperationException("Ya existe otro libro activo con el mismo ISBN.");

            var book = await _context.Books
                .FirstOrDefaultAsync(b => b.Id == id && b.IsActive);

            if (book == null)
                return false;

            book.Title = dto.Title;
            book.Author = dto.Author;
            book.Year = dto.Year;
            book.Isbn = dto.Isbn;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var book = await _context.Books
                .FirstOrDefaultAsync(b => b.Id == id && b.IsActive);

            if (book == null)
                return false;

            book.IsActive = false;
            await _context.SaveChangesAsync();

            return true;
        }


        private async Task<bool> IsIsbnDuplicatedAsync(string? isbn, int? excludeBookId = null)
        {
            if (string.IsNullOrWhiteSpace(isbn))
                return false;

            return await _context.Books.AnyAsync(b =>
                b.Isbn == isbn &&
                b.IsActive &&
                (!excludeBookId.HasValue || b.Id != excludeBookId.Value)
            );
        }

    }
}
