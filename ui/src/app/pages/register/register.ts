import { Component, inject } from '@angular/core';
import { AppModule } from '../../app.module';
import { AbstractControl, ValidationErrors, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-register',
  imports: [AppModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
  providers: [MessageService]
})
export class RegisterComponent {
  private messageService = inject(MessageService);
  registerForm: FormGroup;

  roleOptions = [
    { label: 'Инвеститор / Купувач', value: 'buyer' },
    { label: 'Собственик / Продавач', value: 'seller' }
  ];

  constructor(
    private fb: FormBuilder,
    // private googleAuthService: GoogleAuthService,
    private http: HttpClient,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password1: ['', [Validators.required, Validators.minLength(6)]],
      password2: ['', [Validators.required, Validators.minLength(6)]],
      role: ['buyer', Validators.required]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const p1 = control.get('password1')?.value;
    const p2 = control.get('password2')?.value;

    if (p1 !== p2) {
      control.get('password2')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    return null;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const { fullName, email, password1, role } = this.registerForm.value;

      const registerData = { fullName, email, password: password1, role };

      this.http.post('http://localhost:5000/api/auth/register', registerData)
        .subscribe({
          next: (response: any) => {
            console.log('Бекендът отговори:', response);

            this.messageService.add({ severity: 'success', summary: response.message, detail: response.body });
            
            setTimeout(() => this.router.navigate(['/login']), 3500);
          },
          error: (err) => {
            console.error('Грешка от бекенда:', err.error.message);
            this.messageService.add({ severity: 'error', summary: err.error.message, detail: '' });
          }
        });
    }
  }
}
