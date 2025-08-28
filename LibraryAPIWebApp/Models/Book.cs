using System.ComponentModel.DataAnnotations;

namespace LibraryAPIWebApp.Models
{
    public class Book
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Field must not be empty")]
        public string Title { get; set; }
        public string? Description { get; set; }
        public int AuthorId { get; set; }
        public virtual Author Author { get; set; }
    }
}
