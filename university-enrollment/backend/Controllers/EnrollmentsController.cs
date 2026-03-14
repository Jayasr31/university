using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityEnrollment.Data;
using UniversityEnrollment.Models;

namespace UniversityEnrollment.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EnrollmentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public EnrollmentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll([FromQuery] int? courseId, [FromQuery] string? semester)
    {
        var query = _context.Enrollments.Include(e => e.Course).AsQueryable();
        if (courseId.HasValue) query = query.Where(e => e.CourseId == courseId);
        if (!string.IsNullOrEmpty(semester)) query = query.Where(e => e.Semester == semester);
        return await query.Select(e => new {
            e.EnrollmentId, e.StudentName, e.CourseId,
            CourseTitle = e.Course!.Title, e.Semester, e.EnrolledAt
        }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetById(int id)
    {
        var enrollment = await _context.Enrollments
            .Include(e => e.Course)
            .Where(e => e.EnrollmentId == id)
            .Select(e => new {
                e.EnrollmentId, e.StudentName, e.CourseId,
                CourseTitle = e.Course!.Title, e.Semester, e.EnrolledAt
            }).FirstOrDefaultAsync();
        if (enrollment == null) return NotFound();
        return enrollment;
    }

    [HttpPost]
    public async Task<ActionResult<Enrollment>> Create(Enrollment enrollment)
    {
        // Validate duplicate enrollment
        bool duplicate = await _context.Enrollments.AnyAsync(e =>
            e.StudentName == enrollment.StudentName &&
            e.CourseId == enrollment.CourseId &&
            e.Semester == enrollment.Semester);

        if (duplicate)
            return Conflict(new { message = $"{enrollment.StudentName} is already enrolled in this course for {enrollment.Semester}." });

        // Check course capacity
        var course = await _context.Courses.Include(c => c.Enrollments)
            .FirstOrDefaultAsync(c => c.CourseId == enrollment.CourseId);
        if (course == null) return NotFound(new { message = "Course not found." });

        if (course.Enrollments.Count >= course.Capacity)
            return BadRequest(new { message = "Course is at full capacity." });

        enrollment.EnrolledAt = DateTime.UtcNow;
        _context.Enrollments.Add(enrollment);
        await _context.SaveChangesAsync();

        // Mocked SMS notification
        Console.WriteLine($"[SMS] Notification sent to {enrollment.StudentName}: Successfully enrolled in {course.Title} for {enrollment.Semester}.");

        return CreatedAtAction(nameof(GetById), new { id = enrollment.EnrollmentId }, enrollment);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var enrollment = await _context.Enrollments.FindAsync(id);
        if (enrollment == null) return NotFound();
        _context.Enrollments.Remove(enrollment);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpGet("stats")]
    public async Task<ActionResult<object>> GetStats()
    {
        var stats = await _context.Courses
            .Include(c => c.Enrollments)
            .Include(c => c.Professor)
            .Select(c => new {
                c.CourseId, c.Title, c.Capacity,
                Enrolled = c.Enrollments.Count,
                Available = c.Capacity - c.Enrollments.Count,
                ProfessorName = c.Professor!.Name
            }).ToListAsync();
        return Ok(stats);
    }
}
