namespace AttendanceApi.DTOs;

public record LoginRequest(string Username, string Password);

public record AttendanceMarkRequest(int SubjectId, DateTime Date, string Department, string Course, int Year, string Section, List<StudentStatusDto> Students);

public record StudentStatusDto(int StudentId, string Status);

public class AttendanceFilter
{
    public int? StudentId { get; set; }
    public int? SubjectId { get; set; }
    public string? Department { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int? Month { get; set; }
    public int? Year { get; set; }
}
