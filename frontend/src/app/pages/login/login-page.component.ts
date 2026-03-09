import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({selector:'app-login',standalone:true,imports:[FormsModule],template:`<div style="max-width:360px;margin:10vh auto" class="card"><h2>Admin Login</h2><input [(ngModel)]="username" placeholder="username"/><input [(ngModel)]="password" placeholder="password" type="password"/><button class="btn" (click)="submit()">Login</button><p>{{error}}</p></div>`})
export class LoginPageComponent {
  username='admin'; password='admin123'; error='';
  private auth=inject(AuthService); private router=inject(Router);
  submit(){ this.auth.login(this.username,this.password).subscribe({next:()=>this.router.navigate(['/dashboard']),error:()=>this.error='Invalid credentials'}); }
}
