import { Injectable, signal } from '@angular/core';
import { Product, OrderItem } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<OrderItem[]>([]);

  getItems() {
    return this.cartItems;
  }

  addToCart(product: Product) {
    const current = this.cartItems();
    const existing = current.find(item => item.product.id === product.id);
    
    if (existing) {
      existing.quantity += 1;
      this.cartItems.set([...current]);
    } else {
      this.cartItems.set([...current, { product, quantity: 1, price: product.price }]);
    }
  }

  removeFromCart(productId: number) {
    this.cartItems.set(this.cartItems().filter(item => item.product.id !== productId));
  }

  getTotal() {
    return this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
