import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, Order } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // Products
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  createProduct(formData: FormData): Observable<Product> {
    const headers = new HttpHeaders({
      'Authorization': 'Basic ' + btoa('admin:admin123')
    });
    return this.http.post<Product>(`${this.apiUrl}/products`, formData, { headers });
  }

  deleteProduct(id: number): Observable<void> {
    const headers = new HttpHeaders({
      'Authorization': 'Basic ' + btoa('admin:admin123')
    });
    return this.http.delete<void>(`${this.apiUrl}/products/${id}`, { headers });
  }

  // Orders
  createOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/orders`, order);
  }

  getOrders(): Observable<Order[]> {
    const headers = new HttpHeaders({
      'Authorization': 'Basic ' + btoa('admin:admin123')
    });
    return this.http.get<Order[]>(`${this.apiUrl}/orders`, { headers });
  }

  getImageUrl(filename: String): string {
    return `${this.apiUrl}/products/images/${filename}`;
  }
}
