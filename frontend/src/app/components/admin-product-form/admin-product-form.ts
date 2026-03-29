import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="product-form">
      <h2>Nouveau Produit</h2>
      <form (ngSubmit)="save()">
        <div class="form-group">
          <label>Nom de l'article</label>
          <input type="text" [(ngModel)]="name" name="name" placeholder="Ex: Lion en bois" required>
        </div>
        
        <div class="form-group">
          <label>Catégorie</label>
          <select [(ngModel)]="category" name="category">
            <option value="Bois">Bois</option>
            <option value="Bronze">Bronze</option>
            <option value="Collier">Collier</option>
          </select>
        </div>

        <div class="form-group">
          <label>Prix (FCFA)</label>
          <input type="number" [(ngModel)]="price" name="price" required>
        </div>

        <div class="form-group">
          <label>PHOTO (Preuve)</label>
          <input type="file" (change)="onFileSelected($event)" accept="image/*" class="file-input">
          <div *ngIf="preview" class="image-preview">
            <img [src]="preview">
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn-primary">ENREGISTRER</button>
          <button type="button" (click)="onClose.emit()" class="btn-secondary">ANNULER</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    h2 { text-align: center; margin-bottom: 20px; }
    .form-group {
      margin-bottom: 25px;
      label { display: block; font-size: 1.2rem; font-weight: bold; margin-bottom: 10px; }
      input, select { width: 100%; padding: 15px; font-size: 1.1rem; border: 2px solid #ddd; border-radius: 8px; }
      .file-input { border: 2px dashed var(--secondary); padding: 30px; text-align: center; background: #fffdf5; }
    }
    .image-preview { margin-top: 10px; img { width: 100px; height: 100px; object-fit: cover; border-radius: 8px; } }
    .form-actions { display: flex; gap: 20px; button { flex: 1; padding: 20px; font-size: 1.2rem; } }
  `]
})
export class AdminProductFormComponent {
  @Output() onClose = new EventEmitter<void>();
  apiService = inject(ApiService);

  name = '';
  category = 'Bois';
  price = 0;
  description = 'Artisanat Sénégalais';
  selectedFile: File | null = null;
  preview: string | null = null;

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e: any) => this.preview = e.target.result;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  save() {
    if (!this.selectedFile) {
      alert('Veuillez ajouter une photo');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.name);
    formData.append('category', this.category);
    formData.append('price', this.price.toString());
    formData.append('description', this.description);
    formData.append('file', this.selectedFile);

    this.apiService.createProduct(formData).subscribe({
      next: () => {
        alert('Produit enregistré !');
        this.onClose.emit();
      },
      error: (err) => alert('Erreur lors de l\'enregistrement')
    });
  }
}
