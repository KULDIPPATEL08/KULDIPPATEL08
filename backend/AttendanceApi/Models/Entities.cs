namespace AttendanceApi.Models;

public class Student
{
    public int StudentID { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Department { get; set; } = string.Empty;
    public string Course { get; set; } = string.Empty;
    public int Year { get; set; }
    public string Section { get; set; } = string.Empty;
    public string ProfilePhoto { get; set; } = string.Empty;
    public DateTime EnrollmentDate { get; set; }
}

public class Subject
{
    public int SubjectID { get; set; }
    public string SubjectName { get; set; } = string.Empty;
    public string TeacherName { get; set; } = string.Empty;
    public string Department { get; set; } = string.Empty;
    public int Semester { get; set; }
}

public class AttendanceRecord
{
    public int AttendanceID { get; set; }
    public int StudentID { get; set; }
    public int SubjectID { get; set; }
    public DateTime Date { get; set; }
    public string Status { get; set; } = "Present";
}
