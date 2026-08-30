import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { NgmMotionDirective } from '@scripttype/ng-motion'

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule, FormsModule, CommonModule, NgmMotionDirective
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  formLogin!: FormGroup;

  isLoading = signal<boolean>(false);
  isErrorMessage = signal<string | null>(null);

  togglePw = signal<boolean>(false);

  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  ngOnInit(): void {

    this.formLogin = this.fb.group({
      username: [null, Validators.required],
      password: [null, Validators.required]
    })

  }

  toggle() {
    this.togglePw.set(!this.togglePw())
  }

  handleSubmit(): void {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.isErrorMessage.set(null);

    const { username, password } = this.formLogin.value;

    if (username === 'Cliente' && password === 'Talimark') {

      Swal.fire({
        title: 'Iniciando sesión',
        text: 'Validando credenciales...',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      setTimeout(() => {

        const loginExitoso = true;

        if (loginExitoso) {

          const mockResponseData = {
            id: 1,
            name: 'Talimark',
            token: 'jwt-token-generado-por-api'
          };

          this.authService.login(mockResponseData);

          Swal.fire({
            icon: 'success',
            text: 'Credenciales correctas',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            didClose: () => {
              this.router.navigate(['/dashboard/home']);
            }
          });

        } else {

          Swal.fire({
            icon: 'error',
            text: 'Credenciales incorrectas',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true
          });

        }

        this.isLoading.set(false);

      }, 1500);

    } else {

      this.isLoading.set(false);

      Swal.fire({
        icon: 'error',
        text: 'Credenciales incorrectas',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true
      });
    }
  }

}
