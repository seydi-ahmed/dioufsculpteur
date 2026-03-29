import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ApiService } from '../../services/api.service';
import { Order } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="container checkout-page">
      <div class="checkout-grid">
        <div class="checkout-form card">
          <h2>Informations de Livraison</h2>
          <form #checkoutForm="ngForm" (ngSubmit)="placeOrder()">
            <div class="form-group">
              <label>Nom complet</label>
              <input type="text" [(ngModel)]="order.clientName" name="name" required placeholder="Ex: Moussa Diop">
            </div>
            <div class="form-group">
              <label>Téléphone</label>
              <input type="tel" [(ngModel)]="order.clientPhone" name="phone" required placeholder="Ex: 77 123 45 67">
            </div>
            <div class="form-group">
              <label>Adresse de livraison</label>
              <textarea [(ngModel)]="order.deliveryAddress" name="address" required placeholder="Ex: Médina, Rue 22 x 15"></textarea>
            </div>
            <button type="submit" [disabled]="!checkoutForm.valid" class="btn-primary w-100">Confirmer la commande</button>
          </form>
        </div>

        <div class="order-summary card">
          <h3>Résumé</h3>
          <p>Total à payer : <strong>{{ cartService.getTotal() | number:'1.0-0' }} FCFA</strong></p>
          <p class="notice">Le paiement se fera à la livraison.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .checkout-page { padding: 60px 0; }
    .checkout-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 30px;
    }
    .checkout-form { padding: 40px; }
    .order-summary { padding: 30px; background: #fdfdfd; }
    .form-group {
      margin-bottom: 20px;
      label { display: block; margin-bottom: 5px; font-weight: bold; }
      input, textarea { 
        width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; 
        font-size: 1rem;
      }
      textarea { height: 100px; }
    }
    .notice { color: var(--secondary); font-weight: bold; margin-top: 20px; font-style: italic; }
    .w-100 { width: 100%; }
    @media (max-width: 768px) {
      .checkout-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CheckoutComponent {
  cartService = inject(CartService);
  apiService = inject(ApiService);
  router = inject(Router);

  order: Order = {
    clientName: '',
    clientPhone: '',
    deliveryAddress: '',
    totalAmount: this.cartService.getTotal(),
    items: this.cartService.getItems()()
  };

  placeOrder() {
    this.apiService.createOrder(this.order).subscribe({
      next: (res) => {
        alert('Votre commande a été enregistrée avec succès ! Nous vous contacterons bientôt.');
        this.cartService.clearCart();
        this.router.navigate(['/']);
      },
      error: (err) => alert('Erreur lors de la commande. Veuillez réessayer.')
    });
  }
}
