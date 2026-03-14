using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityEnrollment.Data;
using UniversityEnrollment.Models;

namespace UniversityEnrollment.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProfessorsController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProfessorsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Professor>>> GetAll()
    {
        return await _context.Professors.Include(p => p.Courses).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Professor>> GetById(int id)
    {
        var professor = await _context.Professors.Include(p => p.Courses)
            .FirstOrDefaultAsync(p => p.ProfessorId == id);
        if (professor == null) return NotFound();
        return professor;
    }

    [HttpPost]
    public async Task<ActionResult<Professor>> Create(Professor professor)
    {
        _context.Professors.Add(professor);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = professor.ProfessorId }, professor);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Professor professor)
    {
        if (id != professor.ProfessorId) return BadRequest();
        _context.Entry(professor).State = EntityState.Modified;
        try { await _context.SaveChangesAsync(); }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Professors.Any(p => p.ProfessorId == id)) return NotFound();
            throw;
        }
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var professor = await _context.Professors.FindAsync(id);
        if (professor == null) return NotFound();
        _context.Professors.Remove(professor);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
