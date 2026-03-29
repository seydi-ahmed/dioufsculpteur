import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="container product-detail-page" *ngIf="product">
      <div class="detail-grid">
        <div class="image-box">
          <img [src]="apiService.getImageUrl(product.imageUrl)" [alt]="product.name">
        </div>
        <div class="info-box">
          <a routerLink="/products" class="back-link">← Retour aux produits</a>
          <h1>{{ product.name }}</h1>
          <p class="category">{{ product.category }}</p>
          <p class="description">
            Cette œuvre a été sculptée à la main par Ibrahima Diouf au village artisanal 
            de Soumbédioune. Elle représente l'excellence du savoir-faire traditionnel sénégalais.
          </p>
          <div class="price">{{ product.price | number }} FCFA</div>
          <button (click)="addToCart()" class="btn-primary">Ajouter au panier</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .product-detail-page { padding: 60px 0; }
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; }
    .image-box img { width: 100%; border-radius: 12px; }
    .back-link { display: block; margin-bottom: 20px; color: var(--primary); text-decoration: none; }
    .category { color: var(--secondary); font-weight: bold; text-transform: uppercase; }
    .description { margin: 30px 0; font-size: 1.1rem; color: #555; }
    .price { font-size: 2rem; font-weight: bold; margin-bottom: 30px; color: var(--primary); }
    @media (max-width: 768px) { .detail-grid { grid-template-columns: 1fr; } }
  `]
})
export class ProductDetailComponent implements OnInit {
  apiService = inject(ApiService);
  cartService = inject(CartService);
  route = inject(ActivatedRoute);
  
  product?: Product;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.apiService.getProducts().subscribe(products => {
      this.product = products.find(p => p.id === id);
    });
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
      alert('Produit ajouté !');
    }
  }
}
