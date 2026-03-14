using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityEnrollment.Data;
using UniversityEnrollment.Models;

namespace UniversityEnrollment.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController : ControllerBase
{
    private readonly AppDbContext _context;

    public CoursesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        return await _context.Courses
            .Include(c => c.Professor)
            .Include(c => c.Enrollments)
            .Select(c => new {
                c.CourseId, c.Title, c.Credits, c.Capacity, c.ProfessorId,
                ProfessorName = c.Professor!.Name,
                EnrollmentCount = c.Enrollments.Count
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetById(int id)
    {
        var course = await _context.Courses
            .Include(c => c.Professor)
            .Include(c => c.Enrollments)
            .Where(c => c.CourseId == id)
            .Select(c => new {
                c.CourseId, c.Title, c.Credits, c.Capacity, c.ProfessorId,
                ProfessorName = c.Professor!.Name,
                EnrollmentCount = c.Enrollments.Count
            }).FirstOrDefaultAsync();
        if (course == null) return NotFound();
        return course;
    }

    [HttpPost]
    public async Task<ActionResult<Course>> Create(Course course)
    {
        _context.Courses.Add(course);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = course.CourseId }, course);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Course course)
    {
        if (id != course.CourseId) return BadRequest();
        _context.Entry(course).State = EntityState.Modified;
        try { await _context.SaveChangesAsync(); }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Courses.Any(c => c.CourseId == id)) return NotFound();
            throw;
        }
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var course = await _context.Courses.FindAsync(id);
        if (course == null) return NotFound();
        _context.Courses.Remove(course);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
