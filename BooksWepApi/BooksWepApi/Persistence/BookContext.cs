using BooksWepApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BooksWepApi.Persistence
{
    public class BookContext: DbContext
    {
        public BookContext(DbContextOptions<BookContext> options)
           : base(options)
        {
        }

        public DbSet<Book> Books => Set<Book>();

    }
}
