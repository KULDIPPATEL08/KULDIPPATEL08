import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `<h2>Attendance Marking</h2><div class="card"><input type="date" [(ngModel)]="date"/><input [(ngModel)]="subjectId" placeholder="Subject ID"/><button class="btn" (click)="markAllPresent()">Mark All Present</button></div><div class="card" *ngFor="let s of students">{{s.fullName}} <select [(ngModel)]="s.status"><option>Present</option><option>Absent</option><option>Late</option></select></div><button class="btn" (click)="save()">Save</button>`
})
export class AttendancePageComponent {
  api = inject(ApiService);
  students: any[] = [];
  date = '';
  subjectId = 1;

  ngOnInit() {
    const local = localStorage.getItem('students');
    this.students = (local ? JSON.parse(local) : []).map((s: any) => ({ ...s, status: 'Present' }));
  }

  markAllPresent() { this.students.forEach((s) => s.status = 'Present'); }

  save() {
    this.api.markAttendance({
      subjectId: +this.subjectId,
      date: this.date,
      department: '',
      course: '',
      year: 0,
      section: '',
      students: this.students.map((s) => ({ studentId: s.studentID, status: s.status }))
    }).subscribe();
  }
}
