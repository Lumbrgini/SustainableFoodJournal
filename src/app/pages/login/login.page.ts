import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, NavController } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  imports: [ReactiveFormsModule, RouterLink, IonContent],
})
export class LoginPage {
  private authService = inject(AuthService);
  private navCtrl = inject(NavController);

  passwordVisible = signal(false);
  loading = signal(false);
  error = signal<string | null>(null);

  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      const { email, password } = this.form.getRawValue();
      await this.authService.login(email, password);
      await this.navCtrl.navigateRoot('/navigation-tabs/home', { animationDirection: 'forward' });
    } catch (e) {
      this.error.set(this.authService.errorMessage(e));
    } finally {
      this.loading.set(false);
    }
  }
}
