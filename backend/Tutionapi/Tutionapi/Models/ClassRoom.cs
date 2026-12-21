namespace Tutionapi.Models;

public class ClassRoom
{
    public int Id { get; set; }
    public int TeacherId { get; set; }
    public User? Teacher { get; set; }
    public string Title { get; set; } = "";
    public string Subject { get; set; } = "";
    public decimal Fee { get; set; }
}