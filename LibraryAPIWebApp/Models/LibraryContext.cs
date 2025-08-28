using Microsoft.EntityFrameworkCore;

namespace LibraryAPIWebApp.Models
{
    public class LibraryContext : DbContext 
    {
        public virtual DbSet<Author> Authors { get; set; }
        public virtual DbSet<Book> Books { get; set; }
        public LibraryContext(DbContextOptions<LibraryContext> options)
            : base(options) 
        {
            Database.EnsureCreated();
        }
    }
}
