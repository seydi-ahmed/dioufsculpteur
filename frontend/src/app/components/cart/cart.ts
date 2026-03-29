import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="container cart-page">
      <h2>Votre Panier</h2>

      <div *ngIf="cartService.getItems()().length > 0; else emptyCart">
        <div class="cart-items">
          <div *ngFor="let item of cartService.getItems()()" class="cart-item card">
            <div class="item-info">
              <h3>{{ item.product.name }}</h3>
              <p>{{ item.product.price | number:'1.0-0' }} FCFA x {{ item.quantity }}</p>
            </div>
            <div class="item-total">
              <p>{{ (item.product.price * item.quantity) | number:'1.0-0' }} FCFA</p>
              <button (click)="cartService.removeFromCart(item.product.id!)" class="btn-remove">Supprimer</button>
            </div>
          </div>
        </div>

        <div class="cart-summary card">
          <h3>Récapitulatif</h3>
          <div class="summary-line">
            <span>Total :</span>
            <span class="total-amount">{{ cartService.getTotal() | number:'1.0-0' }} FCFA</span>
          </div>
          <button routerLink="/checkout" class="btn-primary w-100">Procéder à la livraison</button>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="empty-state">
          <p>Votre panier est vide.</p>
          <button routerLink="/products" class="btn-primary">Voir les produits</button>
        </div>
      </ng-template>
    </section>
  `,
  styles: [`
    .cart-page { padding: 60px 0; }
    .cart-items { display: flex; flex-direction: column; gap: 20px; margin-bottom: 40px; }
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
    }
    .item-total { text-align: right; }
    .btn-remove { 
      background: none; 
      color: #ff4444; 
      border: 1px solid #ff4444; 
      padding: 5px 10px;
      margin-top: 10px;
      &:hover { background: #ff4444; color: white; }
    }
    .cart-summary {
      padding: 30px;
      max-width: 400px;
      margin-left: auto;
      text-align: right;
    }
    .summary-line {
      display: flex;
      justify-content: space-between;
      font-size: 1.5rem;
      font-weight: bold;
      margin-bottom: 20px;
      .total-amount { color: var(--secondary); }
    }
    .empty-state { text-align: center; padding: 100px 0; font-size: 1.2rem; }
    .w-100 { width: 100%; }
  `]
})
export class CartComponent {
  cartService = inject(CartService);
}
