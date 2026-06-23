import { Component } from '@angular/core';
import { AppModule } from '../../app.module';
import { AbstractControl, ValidationErrors, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [AppModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {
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

      // Обектът, който Node.js очаква
      const registerData = { fullName, email, password: password1, role };

      // Изпращане на POST заявка към бекенда
      this.http.post('http://localhost:5000/api/auth/register', registerData)
        .subscribe({
          next: (response: any) => {
            console.log('Бекендът отговори:', response);
            // При успешна регистрация, пренасочваме потребителя към вход
            this.router.navigate(['/login']);
          },
          error: (err) => {
            console.error('Грешка от бекенда:', err.error.message);
            // Тук по-късно можем да покажем PrimeNG съобщение за грешка на екрана
          }
        });
    }
  }
}
