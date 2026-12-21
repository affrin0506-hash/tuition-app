using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Tutionapi.Data;
using Tutionapi.Dtos;
using Tutionapi.Models;

namespace Tutionapi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClassesController : ControllerBase
{
    private readonly AppDbContext _db;

    public ClassesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<ClassDto>>> GetAll()
    {
        return await _db.Classes
            .OrderBy(c => c.Id)
            .Select(c => new ClassDto
            {
                Id = c.Id,
                Title = c.Title,
                Subject = c.Subject,
                Fee = c.Fee,
                TeacherName = c.Teacher!.Name
            })
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ClassDto>> GetOne(int id)
    {
        var c = await _db.Classes.Include(x => x.Teacher).FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound();

        return new ClassDto
        {
            Id = c.Id,
            Title = c.Title,
            Subject = c.Subject,
            Fee = c.Fee,
            TeacherName = c.Teacher!.Name
        };
    }

    [HttpPost]
    public async Task<ActionResult<ClassDto>> Create(CreateClassDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title) || dto.Fee < 0)
            return BadRequest("Title is required and fee cannot be negative.");

        // Temporary: seeded teacher until login is built
        var teacher = await _db.Users.FirstAsync(u => u.Role == "teacher");

        var c = new ClassRoom
        {
            TeacherId = teacher.Id,
            Title = dto.Title,
            Subject = dto.Subject,
            Fee = dto.Fee
        };

        _db.Classes.Add(c);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOne), new { id = c.Id }, new ClassDto
        {
            Id = c.Id,
            Title = c.Title,
            Subject = c.Subject,
            Fee = c.Fee,
            TeacherName = teacher.Name
        });
    }
}