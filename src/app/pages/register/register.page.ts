import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';

// проверка: password === confirmPassword
const passwordsMatch = (group: AbstractControl): ValidationErrors | null =>
  group.get('password')?.value === group.get('confirmPassword')?.value ? null : { passwordMismatch: true };

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrl: './register.page.scss',
  imports: [ReactiveFormsModule, RouterLink, IonContent],
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly genders = ['Man', 'Woman', 'Diverse'];
  readonly passwordFields = [
    { key: 'password', label: 'Password', placeholder: 'Create a password', visible: signal(false) },
    { key: 'confirmPassword', label: 'Repeat password', placeholder: 'Re-enter your password', visible: signal(false) },
  ];

  loading = signal(false);
  error = signal<string | null>(null);

  form = inject(FormBuilder).nonNullable.group(
    {
      name: ['', [Validators.required]],
      gender: ['', Validators.required],
      age: [null as number | null, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  async submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      const { name, email, password } = this.form.getRawValue();
      await this.authService.register(email, password, name.trim());
      await this.router.navigateByUrl('/navigation-tabs/home', { replaceUrl: true });
    } catch (e) {
      this.error.set(this.authService.errorMessage(e));
    } finally {
      this.loading.set(false);
    }
  }
}
