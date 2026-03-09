import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
@Component({selector:'app-subjects',standalone:true,imports:[CommonModule],template:`<h2>Subjects</h2><div class="card"><table class="table"><tr><th>ID</th><th>Name</th><th>Teacher</th><th>Department</th></tr><tr *ngFor="let s of subjects"><td>{{s.subjectID}}</td><td>{{s.subjectName}}</td><td>{{s.teacherName}}</td><td>{{s.department}}</td></tr></table></div>`})
export class SubjectsPageComponent { api=inject(ApiService); subjects:any[]=[]; ngOnInit(){this.api.getSubjects().subscribe(v=>this.subjects=v)} }
