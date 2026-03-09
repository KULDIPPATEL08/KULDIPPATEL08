using AttendanceApi.Models;
using AttendanceApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AttendanceApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class SubjectsController(InMemoryStore store) : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(store.Subjects);

    [HttpPost]
    public IActionResult Create(Subject subject)
    {
        subject.SubjectID = store.Subjects.Count == 0 ? 1 : store.Subjects.Max(s => s.SubjectID) + 1;
        store.Subjects.Add(subject);
        return Ok(subject);
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Subject updated)
    {
        var subject = store.Subjects.FirstOrDefault(s => s.SubjectID == id);
        if (subject is null) return NotFound();
        updated.SubjectID = id;
        store.Subjects[store.Subjects.IndexOf(subject)] = updated;
        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var subject = store.Subjects.FirstOrDefault(s => s.SubjectID == id);
        if (subject is null) return NotFound();
        store.Subjects.Remove(subject);
        return NoContent();
    }
}
