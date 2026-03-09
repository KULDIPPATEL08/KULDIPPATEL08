import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

@Component({selector:'app-reports',standalone:true,imports:[CommonModule,FormsModule],template:`<h2>Reports</h2><div class="card"><input [(ngModel)]="department" placeholder="Department"><input type="month" [(ngModel)]="month"><button class="btn" (click)="load()">Generate</button><button class="btn-muted" (click)="exportPdf()">PDF</button><button class="btn-muted" (click)="exportExcel()">Excel</button></div><div class="card"><table class="table"><tr><th>Student</th><th>Total</th><th>Present</th><th>Absent</th><th>%</th></tr><tr *ngFor="let r of report" [style.background]="r.attendancePercentage<75?'#7f1d1d':'transparent'"><td>{{r.studentName}}</td><td>{{r.totalClasses}}</td><td>{{r.presentDays}}</td><td>{{r.absentDays}}</td><td>{{r.attendancePercentage}}</td></tr></table></div>`})
export class ReportsPageComponent { api=inject(ApiService); report:any[]=[]; department=''; month='';
load(){const [y,m]=(this.month||'').split('-'); this.api.attendanceReport({department:this.department,month:m,year:y}).subscribe(v=>this.report=v)}
exportPdf(){ const doc=new jsPDF(); doc.text('Attendance Report',10,10); this.report.forEach((r,i)=>doc.text(`${r.studentName} ${r.attendancePercentage}%`,10,20+i*10)); doc.save('report.pdf'); }
exportExcel(){ const ws=XLSX.utils.json_to_sheet(this.report); const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Report'); XLSX.writeFile(wb,'report.xlsx'); }
}
