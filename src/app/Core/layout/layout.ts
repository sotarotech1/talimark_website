import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth-service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

  private authService = inject(AuthService);
  private router = inject(Router);

  handleLogout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

}