import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container products-page">
      <div class="header-products">
        <h2>Catalogue de Sculptures</h2>
        <div class="filters">
          <button (click)="filter('all')" [class.active]="currentCategory === 'all'">Tout</button>
          <button (click)="filter('Bois')" [class.active]="currentCategory === 'Bois'">Bois</button>
          <button (click)="filter('Bronze')" [class.active]="currentCategory === 'Bronze'">Bronze</button>
          <button (click)="filter('Collier')" [class.active]="currentCategory === 'Collier'">Colliers</button>
        </div>
      </div>

      <div class="product-grid">
        <div *ngFor="let product of filteredProducts" class="card product-card">
          <div class="image-container">
            <img [src]="apiService.getImageUrl(product.imageUrl)" [alt]="product.name">
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <p class="category">{{ product.category }}</p>
            <p class="price">{{ product.price | number:'1.0-0' }} FCFA</p>
            <button (click)="addToCart(product)" class="btn-primary w-100">Commander</button>
          </div>
        </div>
      </div>

      <div *ngIf="filteredProducts.length === 0" class="empty-state">
        <p>Chargement des produits ou aucun produit disponible pour le moment...</p>
      </div>
    </section>
  `,
  styles: [`
    .products-page { padding: 60px 0; }
    .header-products { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      margin-bottom: 40px; 
    }
    .filters {
      display: flex;
      gap: 10px;
      button {
        background: white;
        color: var(--primary);
        border: 1px solid var(--primary);
        &.active { background: var(--primary); color: white; }
      }
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 30px;
    }
    .product-card {
      .image-container {
        height: 250px;
        overflow: hidden;
        img { width: 100%; height: 100%; object-fit: cover; }
      }
      .product-info { padding: 20px; text-align: center; }
      h3 { font-size: 1.2rem; margin: 10px 0; }
      .category { color: #888; font-size: 0.9rem; text-transform: uppercase; margin-bottom: 10px; }
      .price { font-size: 1.3rem; font-weight: bold; color: var(--secondary); margin-bottom: 20px; }
      .w-100 { width: 100%; }
    }
    .empty-state { text-align: center; padding: 100px 0; font-size: 1.2rem; color: #888; }
  `]
})
export class ProductListComponent implements OnInit {
  apiService = inject(ApiService);
  cartService = inject(CartService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  currentCategory = 'all';

  ngOnInit() {
    this.apiService.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data;
    });
  }

  filter(category: string) {
    this.currentCategory = category;
    if (category === 'all') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.category === category);
    }
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(`${product.name} ajouté au panier !`);
  }
}
