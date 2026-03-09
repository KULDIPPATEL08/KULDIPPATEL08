using AttendanceApi.Models;
using AttendanceApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AttendanceApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StudentsController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult Get([FromQuery] string? search, [FromQuery] string? department)
    {
        var students = store.Students.AsEnumerable();
        if (!string.IsNullOrWhiteSpace(search))
            students = students.Where(s => s.FullName.Contains(search, StringComparison.OrdinalIgnoreCase) || s.StudentID.ToString().Contains(search));
        if (!string.IsNullOrWhiteSpace(department))
            students = students.Where(s => s.Department.Equals(department, StringComparison.OrdinalIgnoreCase));
        return Ok(students);
    }

    [HttpPost]
    public IActionResult Create(Student student)
    {
        student.StudentID = store.Students.Count == 0 ? 1 : store.Students.Max(s => s.StudentID) + 1;
        store.Students.Add(student);
        return Ok(student);
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Student updated)
    {
        var student = store.Students.FirstOrDefault(s => s.StudentID == id);
        if (student is null) return NotFound();
        updated.StudentID = id;
        store.Students[store.Students.IndexOf(student)] = updated;
        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var student = store.Students.FirstOrDefault(s => s.StudentID == id);
        if (student is null) return NotFound();
        store.Students.Remove(student);
        return NoContent();
    }

    [HttpPost("bulk-delete")]
    public IActionResult BulkDelete([FromBody] int[] ids)
    {
        store.Students.RemoveAll(s => ids.Contains(s.StudentID));
        return NoContent();
    }
}
