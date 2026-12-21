namespace Tutionapi.Dtos;

public class CreateClassDto
{
    public string Title { get; set; } = "";
    public string Subject { get; set; } = "";
    public decimal Fee { get; set; }
}

public class ClassDto
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Subject { get; set; } = "";
    public decimal Fee { get; set; }
    public string TeacherName { get; set; } = "";
}