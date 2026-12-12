import { Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';
import { Router } from '@angular/router';
import { EntriesService } from '../../core/entries.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  constructor() {}

  private authService = inject(AuthService);
  private entriesService = inject(EntriesService);
  private navCtrl = inject(NavController);

  entries = toSignal(this.entriesService.watch(), { initialValue: [] });

  newTitle = '';

  async add() {
    if (!this.newTitle.trim()) return;
    await this.entriesService.add(this.newTitle.trim());
    this.newTitle = '';
  }

  remove(id: string) {
    return this.entriesService.remove(id);
  }

  async logout() {
    await this.authService.logout();
    await this.navCtrl.navigateRoot('/login', { animationDirection: 'back' });
  }
}
