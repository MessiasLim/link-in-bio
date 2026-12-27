import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, effect, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
  // <ion-icon> é um elemento do Ionicons, carregado pelo script no index.html.
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Home {
  protected readonly isLight = signal(localStorage.getItem('theme') === 'light');

  /** A imagem de perfil acompanha o tema. */
  protected readonly avatar = computed(() =>
    this.isLight() ? 'images/avatar-light.jpeg' : 'images/avatar.jpeg',
  );

  constructor() {
    // Aplica o tema no <html> (onde o CSS global lê as variáveis) e salva a escolha.
    effect(() => {
      const isLight = this.isLight();
      document.documentElement.classList.toggle('light', isLight);
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }

  protected toggleTheme(): void {
    this.isLight.update((isLight) => !isLight);
  }
}
