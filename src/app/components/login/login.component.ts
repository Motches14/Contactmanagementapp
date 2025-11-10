import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SharedModule } from '../../shared/shared/shared.module';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SharedModule,CommonModule],
  providers:[AuthService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

 onSubmit() {
  this.auth.login({ Username: this.email, Password: this.password }).subscribe({
    next: (res:any) => {
      this.auth.loginSuccess();  
      localStorage.setItem('token', res.token);
      localStorage.setItem('tokens', res.token);
      // ✅ mark user as logged in
      this.router.navigate(['/contact']);
    },
    error: () => alert('Invalid credentials')
  });
          

}

}
