import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Student, Subject } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient); private base='http://localhost:5000/api';
  getStudents(search=''){ return this.http.get<Student[]>(`${this.base}/students`, { params: new HttpParams().set('search', search) }); }
  createStudent(payload: Partial<Student>){ return this.http.post<Student>(`${this.base}/students`, payload); }
  updateStudent(id:number,payload:Student){ return this.http.put<Student>(`${this.base}/students/${id}`, payload); }
  deleteStudent(id:number){ return this.http.delete(`${this.base}/students/${id}`); }
  bulkDelete(ids:number[]){ return this.http.post(`${this.base}/students/bulk-delete`, ids); }
  getSubjects(){ return this.http.get<Subject[]>(`${this.base}/subjects`); }
  createSubject(payload: Partial<Subject>){ return this.http.post<Subject>(`${this.base}/subjects`, payload); }
  updateSubject(id:number,payload:Subject){ return this.http.put<Subject>(`${this.base}/subjects/${id}`, payload); }
  deleteSubject(id:number){ return this.http.delete(`${this.base}/subjects/${id}`); }
  markAttendance(payload:any){ return this.http.post(`${this.base}/attendance/mark`, payload); }
  attendanceReport(params:any){ return this.http.get<any[]>(`${this.base}/attendance/report`,{params}); }
}
