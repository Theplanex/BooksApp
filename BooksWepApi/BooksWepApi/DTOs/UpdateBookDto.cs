using System.ComponentModel.DataAnnotations;

namespace BooksWepApi.DTOs
{
    public class UpdateBookDto
    {
        [Required]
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
    }
}
