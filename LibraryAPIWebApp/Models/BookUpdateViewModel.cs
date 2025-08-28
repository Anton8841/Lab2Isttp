using System.ComponentModel.DataAnnotations;

namespace LibraryAPIWebApp.Models
{
    public class BookUpdateViewModel
    {
        [Required]
        public int Id { get; set; }

        [Required(ErrorMessage = "Field must not be empty")]
        public string Title { get; set; }

        public string? Description { get; set; }

        [Required(ErrorMessage = "Field must not be empty")]
        public int AuthorId { get; set; }
    }
}
