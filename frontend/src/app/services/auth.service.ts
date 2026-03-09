import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  login(username: string, password: string) {
    return this.http.post<{ token: string }>('http://localhost:5000/api/auth/login', { username, password }).pipe(
      tap((res) => localStorage.setItem('token', res.token))
    );
  }
  isLoggedIn() { return !!localStorage.getItem('token'); }
  logout() { localStorage.removeItem('token'); this.router.navigate(['/login']); }
}
