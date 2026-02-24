import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterOutlet, RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  activeTab = signal('home');

  tabs = [
    { id: 'home', label: 'Início', icon: 'dashboard', route: '/' },
    { id: 'map', label: 'Mapas', icon: 'map', route: '/map' },
    { id: 'missions', label: 'Missões', icon: 'assignment', route: '/missions' },
    { id: 'items', label: 'Itens', icon: 'auto_awesome', route: '/items' },
    { id: 'profile', label: 'Perfil', icon: 'person', route: '/profile' },
  ];
}
