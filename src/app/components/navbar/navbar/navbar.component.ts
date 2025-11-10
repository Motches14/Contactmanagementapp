import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { SharedModule } from '../../../shared/shared/shared.module';
import { Router, RouterOutlet } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SharedModule,RouterOutlet],
  providers:[AuthService],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
 constructor(public auth: AuthService,private router :Router) {}
logout() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Do you want to logout?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes',
    cancelButtonText: 'No',
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33'
  }).then((result) => {
    if (result.isConfirmed) {
      this.auth.logout(); 
    this.router.navigate(['/login']);
    localStorage.removeItem('auth');
    localStorage.clear();
      Swal.fire('Logged out!', 'You have been logged out successfully.', 'success');
    } else {
      Swal.close();
    }
  });
}

}
