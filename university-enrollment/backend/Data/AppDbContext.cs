using Microsoft.EntityFrameworkCore;
using UniversityEnrollment.Models;

namespace UniversityEnrollment.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Professor> Professors => Set<Professor>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Enrollment> Enrollments => Set<Enrollment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Unique constraint: student can't enroll in same course twice in same semester
        modelBuilder.Entity<Enrollment>()
            .HasIndex(e => new { e.StudentName, e.CourseId, e.Semester })
            .IsUnique();

        // Seed data
        modelBuilder.Entity<Professor>().HasData(
            new Professor { ProfessorId = 1, Name = "Dr. Alice Johnson", Department = "Computer Science" },
            new Professor { ProfessorId = 2, Name = "Dr. Bob Smith", Department = "Mathematics" },
            new Professor { ProfessorId = 3, Name = "Dr. Carol White", Department = "Physics" }
        );

        modelBuilder.Entity<Course>().HasData(
            new Course { CourseId = 1, Title = "Introduction to Programming", Credits = 3, ProfessorId = 1, Capacity = 30 },
            new Course { CourseId = 2, Title = "Data Structures & Algorithms", Credits = 4, ProfessorId = 1, Capacity = 25 },
            new Course { CourseId = 3, Title = "Calculus I", Credits = 3, ProfessorId = 2, Capacity = 40 },
            new Course { CourseId = 4, Title = "Linear Algebra", Credits = 3, ProfessorId = 2, Capacity = 35 },
            new Course { CourseId = 5, Title = "Quantum Mechanics", Credits = 4, ProfessorId = 3, Capacity = 20 }
        );
    }
}
