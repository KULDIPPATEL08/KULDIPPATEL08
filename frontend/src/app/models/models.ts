export interface Student { studentID: number; fullName: string; email: string; phone: string; department: string; course: string; year: number; section: string; profilePhoto: string; enrollmentDate: string; }
export interface Subject { subjectID: number; subjectName: string; teacherName: string; department: string; semester: number; }
export interface AttendanceRecord { attendanceID: number; studentID: number; subjectID: number; date: string; status: 'Present'|'Absent'|'Late'; }
