namespace Tutionapi.Models;

public class ClassSession
{
    public int Id { get; set; }
    public int ClassRoomId { get; set; }
    public ClassRoom? ClassRoom { get; set; }
    public DateTime StartTime { get; set; }
    public string RoomName { get; set; } = Guid.NewGuid().ToString();
    public string Status { get; set; } = "upcoming"; // upcoming, live, completed
}