import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    
    <footer>
      <div class="container footer-content">
        <div class="contact-info">
          <h3>Contactez Ibrahima Diouf</h3>
          <p>📍 Soumbédioune, Dakar, Sénégal</p>
          <p>📞 +221 77 647 22 31</p>
          <p>📧 dioufsculpteur&#64;gmail.com</p>
        </div>
        <div class="footer-logo">
          <h2>DIOUF SCULPTEUR</h2>
          <p>&copy; 2026 - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    main { min-height: 80vh; }
    footer {
      background: var(--accent);
      color: white;
      padding: 60px 0;
      margin-top: 60px;
    }
    .footer-content {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 40px;
    }
    h3 { color: var(--secondary); margin-bottom: 20px; }
  `]
})
export class App {
  name = 'diouf-sculpteur';
}
