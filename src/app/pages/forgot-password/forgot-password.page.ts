import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  templateUrl: './forgot-password.page.html',
  styleUrl: './forgot-password.page.scss',
  imports: [ReactiveFormsModule, RouterLink, IonContent],
})
export class ForgotPasswordPage {
  private authService = inject(AuthService);

  loading = signal(false);
  sent = signal(false);
  error = signal<string | null>(null);

  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  async submit() {
    if (this.form.invalid || this.loading() || this.sent()) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.authService.resetPassword(this.form.getRawValue().email);
      this.sent.set(true);
    } catch (e) {
      this.error.set(this.authService.errorMessage(e));
    } finally {
      this.loading.set(false);
    }
  }
}
