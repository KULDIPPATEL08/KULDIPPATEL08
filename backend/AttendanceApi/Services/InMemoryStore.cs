using AttendanceApi.Models;

namespace AttendanceApi.Services;

public class InMemoryStore
{
    public List<Student> Students { get; } =
    [
        new() { StudentID = 1, FullName = "Ava Smith", Email = "ava@example.com", Phone = "1234567890", Department = "CSE", Course = "B.Tech", Year = 2, Section = "A", EnrollmentDate = DateTime.UtcNow.AddMonths(-10), ProfilePhoto = "" },
        new() { StudentID = 2, FullName = "Liam Brown", Email = "liam@example.com", Phone = "1234567891", Department = "ECE", Course = "B.Tech", Year = 3, Section = "B", EnrollmentDate = DateTime.UtcNow.AddMonths(-8), ProfilePhoto = "" }
    ];

    public List<Subject> Subjects { get; } =
    [
        new() { SubjectID = 1, SubjectName = "Data Structures", TeacherName = "Prof. Alan", Department = "CSE", Semester = 3 },
        new() { SubjectID = 2, SubjectName = "Digital Systems", TeacherName = "Prof. Kim", Department = "ECE", Semester = 5 }
    ];

    public List<AttendanceRecord> AttendanceRecords { get; } = [];
}
