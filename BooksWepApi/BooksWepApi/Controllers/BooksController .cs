using BooksWepApi.DTOs;
using BooksWepApi.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace BooksWepApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly BookService _bookService;

        public BooksController(BookService bookService)
        {
            _bookService = bookService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll() 
        {
            var books = await _bookService.GetAllAsync();

            return Ok(books);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var book = await _bookService.GetByIdAsync(id);
            if (book == null) return NotFound();

            return Ok(book);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateBookDto dto)
        {
            
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
               var createdBook = await _bookService.CreateAsync(dto);

               return CreatedAtAction(
                   nameof(GetById),
                   new { id = createdBook.Id },
                   createdBook
               );
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }

        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateBookDto dto)
        {
            if (id <= 0)
                return BadRequest("El Id debe ser mayor que cero");

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                var updated = await _bookService.UpdateAsync(dto,id);

                if (!updated)
                    return NotFound();

                return NoContent();
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            if (id <= 0)
                return BadRequest("El Id debe ser mayor que cero");

            var deleted = await _bookService.DeleteAsync(id);

            if (!deleted)
                return NotFound();

            return NoContent();
        }




    }
}
