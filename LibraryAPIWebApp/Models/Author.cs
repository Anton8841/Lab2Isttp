using System.ComponentModel.DataAnnotations;
using System.Runtime.InteropServices.JavaScript;
using System.Text.Json.Serialization;

namespace LibraryAPIWebApp.Models
{
    public class Author
    {
        public Author() 
        {
            Books = new List<Book>();
        }
        public int Id { get; set; }
        [Required(ErrorMessage ="Field must not be empty")]
        public string Name { get; set; }
        [JsonIgnore]
        public virtual ICollection<Book> Books { get; set; }
    }
}
