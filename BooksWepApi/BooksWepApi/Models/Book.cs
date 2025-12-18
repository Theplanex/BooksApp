using System.ComponentModel.DataAnnotations;

namespace BooksWepApi.Models
{    public class Book
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = null!;

        [Required]
        [MaxLength(150)]
        public string Author { get; set; } = null!;

        public int? Year { get; set; }

        [MaxLength(20)]
        public string? Isbn { get; set; }

        public bool IsActive { get; set; }

    }
}
