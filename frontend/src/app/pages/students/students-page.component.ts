import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Student } from '../../models/models';

@Component({selector:'app-students',standalone:true,imports:[FormsModule,CommonModule],template:`
<h2>Students</h2>
<div class="card"><input [(ngModel)]="search" placeholder="Search"/><button class="btn" (click)="load()">Search</button><button class="btn-danger" (click)="bulkDelete()">Bulk Delete</button></div>
<div class="card"><table class="table"><tr><th></th><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Actions</th></tr><tr *ngFor="let s of students"><td><input type="checkbox" (change)="toggle(s.studentID,$event)"/></td><td>{{s.studentID}}</td><td>{{s.fullName}}</td><td>{{s.department}}</td><td>{{s.email}}</td><td><button class="btn-danger" (click)="delete(s.studentID)">Delete</button></td></tr></table></div>
`})
export class StudentsPageComponent { api=inject(ApiService); students:Student[]=[]; search=''; selected=new Set<number>();
ngOnInit(){this.load();}
load(){this.api.getStudents(this.search).subscribe(v=>{this.students=v;localStorage.setItem('students',JSON.stringify(v));});}
toggle(id:number,e:any){e.target.checked?this.selected.add(id):this.selected.delete(id)}
delete(id:number){this.api.deleteStudent(id).subscribe(()=>this.load())}
bulkDelete(){this.api.bulkDelete([...this.selected]).subscribe(()=>this.load())}
}
