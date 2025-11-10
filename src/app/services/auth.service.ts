import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = false;

  constructor(private http: HttpClient,private router :Router) {}

  login(credentials: any): Observable<any> {
   return this.http.post(`${environment.serverUrl}api/Auth/token`, credentials);
  }

  loginSuccess() {
    this.loggedIn = true;
    localStorage.setItem('auth', 'true');
  }

 isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}

logout() {
  localStorage.removeItem('token');
  this.router.navigate(['/login']).then(() => {
    window.location.reload();
  });
}

}
