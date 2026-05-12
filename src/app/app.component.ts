import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ToastContainerComponent } from './components/toast/toast-container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, ToastContainerComponent],
  template: `
    <div class="app-shell">
      <app-sidebar />
      <main class="main">
        <router-outlet />
      </main>
    </div>
    <app-toast-container />
  `,
  styles: [`
    .app-shell {
      display: flex;
      min-height: 100vh;
      overflow: hidden;
    }
    .main {
      margin-left: 240px;
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      overflow-y: auto;
    }
  `]
})
export class AppComponent {}
