import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Product, Order } from '../../models/product.model';
import { AdminProductFormComponent } from '../admin-product-form/admin-product-form';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, AdminProductFormComponent],
  template: `
    <section class="container admin-dashboard">
      <div class="admin-header">
        <h1>Espace de Travail - Ibrahima Diouf</h1>
        <button (click)="auth.logout()" class="btn-secondary">Déconnexion</button>
      </div>

      <div class="tabs">
        <button (click)="tab = 'products'" [class.active]="tab === 'products'">Gérer les Produits</button>
        <button (click)="tab = 'orders'" [class.active]="tab === 'orders'">Voir les Commandes</button>
      </div>

      <div *ngIf="tab === 'products'">
        <div class="actions">
          <button (click)="showForm = true" class="btn-primary add-btn">
            ➕ AJOUTER UN NOUVEAU PRODUIT
          </button>
        </div>

        <div *ngIf="showForm" class="modal">
          <div class="modal-content card">
            <app-admin-product-form (onClose)="showForm = false; refreshProducts()"></app-admin-product-form>
          </div>
        </div>

        <div class="product-grid">
          <div *ngFor="let p of products" class="product-item card">
            <img [src]="apiService.getImageUrl(p.imageUrl)" [alt]="p.name">
            <div class="info">
              <h3>{{ p.name }}</h3>
              <p>{{ p.price | number }} FCFA</p>
              <button (click)="deleteProduct(p.id!)" class="btn-remove">Effacer</button>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="tab === 'orders'">
        <div class="orders-list">
          <div *ngFor="let o of orders" class="order-item card">
            <div class="order-header">
              <h3>Commande de {{ o.clientName }}</h3>
              <span class="status">{{ o.status }}</span>
            </div>
            <p><strong>Téléphone:</strong> {{ o.clientPhone }}</p>
            <p><strong>Adresse:</strong> {{ o.deliveryAddress }}</p>
            <p><strong>Total:</strong> {{ o.totalAmount | number }} FCFA</p>
            <div class="order-details">
              <h4>Articles:</h4>
              <ul>
                <li *ngFor="let item of o.items">
                  {{ item.product.name }} (x{{ item.quantity }})
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .admin-dashboard { padding: 40px 0; }
    .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .tabs { display: flex; gap: 20px; margin-bottom: 30px; button { font-size: 1.1rem; padding: 15px 30px; background: white; color: var(--primary); border: 2px solid var(--primary); &.active { background: var(--primary); color: white; } } }
    .add-btn { font-size: 1.5rem; padding: 20px 40px; margin-bottom: 40px; width: 100%; border-radius: 12px; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .product-item { 
      text-align: center; 
      img { width: 100%; height: 150px; object-fit: cover; }
      .info { padding: 15px; }
      h3 { font-size: 1rem; margin: 5px 0; }
    }
    .btn-remove { background: #ff4444; color: white; border-radius: 4px; padding: 5px 10px; margin-top: 10px; width: 100%; }
    .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; justify-content: center; align-items: center; z-index: 2000; }
    .modal-content { max-width: 600px; width: 90%; background: white; padding: 30px; }
    .order-item { padding: 20px; margin-bottom: 20px; }
    .order-header { display: flex; justify-content: space-between; }
    .status { background: #eee; padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  apiService = inject(ApiService);
  auth = inject(AuthService);
  router = inject(Router);

  products: Product[] = [];
  orders: Order[] = [];
  tab = 'products';
  showForm = false;

  ngOnInit() {
    if (!this.auth.isLoggedIn()()) {
      this.router.navigate(['/admin/login']);
      return;
    }
    this.refreshProducts();
    this.refreshOrders();
  }

  refreshProducts() {
    this.apiService.getProducts().subscribe(data => this.products = data);
  }

  refreshOrders() {
    this.apiService.getOrders().subscribe(data => this.orders = data);
  }

  deleteProduct(id: number) {
    if (confirm('Voulez-vous vraiment effacer ce produit ?')) {
      this.apiService.deleteProduct(id).subscribe(() => this.refreshProducts());
    }
  }
}
