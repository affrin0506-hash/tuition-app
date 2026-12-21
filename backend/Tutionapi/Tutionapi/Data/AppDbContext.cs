using Tutionapi.Models;

namespace Tutionapi.Data
{
    public class AppDbContext
    {

        public DbSet<ClassSession> Sessions => Set<ClassSession>();
    }
}
