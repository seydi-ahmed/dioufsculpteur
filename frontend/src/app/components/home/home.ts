import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-pattern hero-section">
      <div class="container hero-content">
        <div class="hero-text">
          <h1>Ibrahima Diouf</h1>
          <p class="subtitle">Artisan Sculpteur à Soumbédioune, Dakar</p>
          <p class="description">
            Bienvenue dans l'univers de mon père, Ibrahima Diouf. 
            Depuis des décennies, il façonne le bois et le bronze pour donner vie 
            à l'histoire et à la beauté du Sénégal. Chaque pièce est unique, 
            sculptée avec passion au Village Artisanal de Soumbédioune.
          </p>
          <div class="cta-buttons">
            <button routerLink="/products" class="btn-primary">Découvrir les Sculptures</button>
            <a href="https://wa.me/221776472231" target="_blank" class="btn-whatsapp">
              Contact via WhatsApp
            </a>
          </div>
        </div>
        <div class="hero-image">
          <img src="/assets/father.jpg" alt="Ibrahima Diouf - Sculpteur">
          <div class="image-overlay"></div>
        </div>
      </div>
    </div>

    <section class="container info-section">
      <div class="info-card">
        <h3>Savoir-faire</h3>
        <p>Sculpture sur bois (Ebène, Teck), Bronze, Bijoux artisanaux et Colliers Africains.</p>
      </div>
      <div class="info-card">
        <h3>Localisation</h3>
        <p>Village Artisanal de Soumbédioune, Dakar. Maison: Liberté 6 villa 6524.</p>
      </div>
      <div class="info-card">
        <h3>Livraison</h3>
        <p>Nous livrons partout au Sénégal et à l'international sur demande.</p>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      padding: 60px 0;
      min-height: 500px;
      display: flex;
      align-items: center;
    }
    .hero-content {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 40px;
      align-items: center;
    }
    h1 { font-size: 3.5rem; margin-bottom: 0.5rem; }
    .subtitle { 
      font-size: 1.2rem; 
      color: var(--secondary); 
      font-weight: bold; 
      margin-bottom: 2rem;
      text-transform: uppercase;
      letter-spacing: 2px;
    }
    .description { font-size: 1.1rem; margin-bottom: 3rem; color: #555; }
    .hero-image {
      position: relative;
      img { 
        width: 100%; 
        border-radius: 15px; 
        box-shadow: 20px 20px 0 var(--secondary);
      }
    }
    .cta-buttons {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }
    .btn-whatsapp {
      background-color: #25d366;
      color: white;
      text-decoration: none;
      padding: 10px 20px;
      border-radius: 4px;
      font-weight: bold;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      &:hover { background-color: #128c7e; }
    }
    .info-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-top: -50px;
      padding-bottom: 60px;
      position: relative;
      z-index: 10;
    }
    .info-card {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      border-bottom: 5px solid var(--secondary);
      h3 { margin-top: 0; }
    }
    @media (max-width: 992px) {
      .hero-content { grid-template-columns: 1fr; text-align: center; }
      .cta-buttons { justify-content: center; }
      h1 { font-size: 2.5rem; }
      .hero-image img { box-shadow: 10px 10px 0 var(--secondary); }
    }
  `]
})
export class HomeComponent {}
