using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Tutionapi.Data;
using Tutionapi.Dtos;
using Tutionapi.Models;

namespace Tutionapi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SessionsController : ControllerBase
{
    private readonly AppDbContext _db;

    public SessionsController(AppDbContext db) => _db = db;

    // GET /api/sessions            -> all sessions
    // GET /api/sessions?classId=1  -> sessions of one course
    [HttpGet]
    public async Task<ActionResult<List<SessionDto>>> GetAll([FromQuery] int? classId)
    {
        var query = _db.Sessions.AsQueryable();
        if (classId != null) query = query.Where(s => s.ClassRoomId == classId);

        return await query
            .OrderBy(s => s.StartTime)
            .Select(s => new SessionDto
            {
                Id = s.Id,
                ClassId = s.ClassRoomId,
                ClassTitle = s.ClassRoom!.Title,
                StartTime = s.StartTime,
                Status = s.Status
            })
            .ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<SessionDto>> Create(CreateSessionDto dto)
    {
        var course = await _db.Classes.FindAsync(dto.ClassId);
        if (course == null) return NotFound("Course not found.");

        var s = new ClassSession
        {
            ClassRoomId = course.Id,
            // PostgreSQL needs UTC dates
            StartTime = DateTime.SpecifyKind(dto.StartTime, DateTimeKind.Utc)
        };

        _db.Sessions.Add(s);
        await _db.SaveChangesAsync();

        return new SessionDto
        {
            Id = s.Id,
            ClassId = s.ClassRoomId,
            ClassTitle = course.Title,
            StartTime = s.StartTime,
            Status = s.Status
        };
    }
}