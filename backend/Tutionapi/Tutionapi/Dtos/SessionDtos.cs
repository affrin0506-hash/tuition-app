namespace Tutionapi.Dtos;

public class CreateSessionDto
{
    public int ClassId { get; set; }
    public DateTime StartTime { get; set; }
}

public class SessionDto
{
    public int Id { get; set; }
    public int ClassId { get; set; }
    public string ClassTitle { get; set; } = "";
    public DateTime StartTime { get; set; }
    public string Status { get; set; } = "";
}