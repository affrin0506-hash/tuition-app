namespace Tutionapi.Models;

public class Attendance
{
    public int Id { get; set; }
    public int ClassSessionId { get; set; }
    public int StudentId { get; set; }
    public DateTime JoinedAt { get; set; }
    public DateTime? LeftAt { get; set; }
}