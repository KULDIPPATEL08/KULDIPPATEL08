using AttendanceApi.DTOs;
using AttendanceApi.Models;
using AttendanceApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AttendanceApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AttendanceController(InMemoryStore store) : ControllerBase
{
    [HttpPost("mark")]
    public IActionResult Mark(AttendanceMarkRequest request)
    {
        foreach (var s in request.Students)
        {
            var existing = store.AttendanceRecords.FirstOrDefault(a => a.StudentID == s.StudentId && a.SubjectID == request.SubjectId && a.Date.Date == request.Date.Date);
            if (existing is not null)
            {
                existing.Status = s.Status;
                continue;
            }

            store.AttendanceRecords.Add(new AttendanceRecord
            {
                AttendanceID = store.AttendanceRecords.Count == 0 ? 1 : store.AttendanceRecords.Max(a => a.AttendanceID) + 1,
                StudentID = s.StudentId,
                SubjectID = request.SubjectId,
                Date = request.Date,
                Status = s.Status
            });
        }

        return Ok(new { message = "Attendance saved" });
    }

    [HttpGet("student/{id:int}")]
    public IActionResult StudentReport(int id)
    {
        var data = store.AttendanceRecords.Where(a => a.StudentID == id);
        return Ok(data);
    }

    [HttpGet("report")]
    public IActionResult Report([FromQuery] AttendanceFilter filter)
    {
        var records = store.AttendanceRecords.AsEnumerable();
        if (filter.StudentId.HasValue) records = records.Where(r => r.StudentID == filter.StudentId);
        if (filter.SubjectId.HasValue) records = records.Where(r => r.SubjectID == filter.SubjectId);
        if (!string.IsNullOrWhiteSpace(filter.Department))
        {
            var studentIds = store.Students.Where(s => s.Department == filter.Department).Select(s => s.StudentID).ToHashSet();
            records = records.Where(r => studentIds.Contains(r.StudentID));
        }
        if (filter.StartDate.HasValue) records = records.Where(r => r.Date.Date >= filter.StartDate.Value.Date);
        if (filter.EndDate.HasValue) records = records.Where(r => r.Date.Date <= filter.EndDate.Value.Date);
        if (filter.Month.HasValue) records = records.Where(r => r.Date.Month == filter.Month);
        if (filter.Year.HasValue) records = records.Where(r => r.Date.Year == filter.Year);

        var grouped = records.GroupBy(r => r.StudentID)
            .Select(g =>
            {
                var total = g.Count();
                var present = g.Count(x => x.Status == "Present");
                var absent = g.Count(x => x.Status == "Absent");
                return new
                {
                    StudentId = g.Key,
                    StudentName = store.Students.FirstOrDefault(s => s.StudentID == g.Key)?.FullName ?? "Unknown",
                    TotalClasses = total,
                    PresentDays = present,
                    AbsentDays = absent,
                    AttendancePercentage = total == 0 ? 0 : Math.Round((double)present * 100 / total, 2)
                };
            });

        return Ok(grouped);
    }
}
