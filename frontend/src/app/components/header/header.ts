import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <div class="container nav-container">
        <a routerLink="/" class="logo">
          <span class="diouf">DIOUF</span>
          <span class="sculpteur">SCULPTEUR</span>
        </a>
        <nav>
          <a routerLink="/">Accueil</a>
          <a routerLink="/products">Produits</a>
          <a routerLink="/cart" class="cart-link">
            Panier ({{ cartService.getItems()().length }})
          </a>
          <a routerLink="/admin/login" class="admin-link">Admin</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    header {
      background-color: var(--primary);
      color: white;
      padding: 15px 0;
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
    .nav-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      text-decoration: none;
      color: white;
      display: flex;
      flex-direction: column;
      line-height: 1;
      .diouf { font-weight: 900; font-size: 1.5rem; letter-spacing: 3px; }
      .sculpteur { font-size: 0.8rem; letter-spacing: 5px; color: var(--secondary); }
    }
    nav {
      display: flex;
      gap: 20px;
      a {
        text-decoration: none;
        color: white;
        font-weight: 500;
        transition: color 0.3s;
        &:hover { color: var(--secondary); }
      }
    }
  `]
})
export class HeaderComponent {
  cartService = inject(CartService);
}
