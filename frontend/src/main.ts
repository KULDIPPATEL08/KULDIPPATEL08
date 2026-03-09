import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { Component, inject } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AuthGuard } from './app/guards/auth.guard';
import { authInterceptor } from './app/interceptors/auth.interceptor';
import { LoginPageComponent } from './app/pages/login/login-page.component';
import { DashboardPageComponent } from './app/pages/dashboard/dashboard-page.component';
import { StudentsPageComponent } from './app/pages/students/students-page.component';
import { SubjectsPageComponent } from './app/pages/subjects/subjects-page.component';
import { AttendancePageComponent } from './app/pages/attendance/attendance-page.component';
import { ReportsPageComponent } from './app/pages/reports/reports-page.component';
import { AnalyticsPageComponent } from './app/pages/analytics/analytics-page.component';
import { SettingsPageComponent } from './app/pages/settings/settings-page.component';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './app/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  template: `
  <div *ngIf="!isLoginRoute(); else loginTpl" class="layout">
    <aside class="sidebar">
      <h3>Attendance SaaS</h3>
      <a routerLink="/dashboard">Dashboard</a> |
      <a routerLink="/students">Students</a> |
      <a routerLink="/subjects">Subjects</a> |
      <a routerLink="/attendance">Attendance</a> |
      <a routerLink="/reports">Reports</a> |
      <a routerLink="/analytics">Analytics</a> |
      <a routerLink="/settings">Settings</a>
      <button class="btn-muted" (click)="logout()">Logout</button>
    </aside>
    <main class="content"><router-outlet /></main>
  </div>
  <ng-template #loginTpl><router-outlet /></ng-template>`
})
class AppComponent {
  router = inject(Router);
  auth = inject(AuthService);
  isLoginRoute() { return this.router.url.startsWith('/login'); }
  logout() { this.auth.logout(); }
}

const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [AuthGuard] },
  { path: 'students', component: StudentsPageComponent, canActivate: [AuthGuard] },
  { path: 'subjects', component: SubjectsPageComponent, canActivate: [AuthGuard] },
  { path: 'attendance', component: AttendancePageComponent, canActivate: [AuthGuard] },
  { path: 'reports', component: ReportsPageComponent, canActivate: [AuthGuard] },
  { path: 'analytics', component: AnalyticsPageComponent, canActivate: [AuthGuard] },
  { path: 'settings', component: SettingsPageComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))]
});
