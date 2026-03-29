# Diouf Sculpteur - Site de l'Artisan Ibrahima Diouf

Ce site a été conçu pour **Ibrahima Diouf**, artisan sculpteur travaillant au Village Artisanal de Soumbédioune (Dakar, Sénégal). Il permet de présenter ses œuvres (sculptures en bois, bronze, colliers) et de faciliter les commandes en ligne.

## Fonctionnalités
- **Partie Client :**
  - Galerie des produits avec filtres (Bois, Bronze, Collier).
  - Panier d'achat simple.
  - Commande en ligne avec informations de livraison (Paiement à la livraison).
- **Partie Admin (Simplifiée) :**
  - Connexion sécurisée (`admin` / `admin123`).
  - Ajout de nouveaux produits avec photo (preuve).
  - Gestion (suppression) des produits.
  - Consultation des commandes reçues.

## Technologies Utilisées
- **Frontend :** Angular 20 (Latest)
- **Backend :** Spring Boot 3.2 (Java 21)
- **Base de données :** MySQL 8.0
- **Build :** Maven & NPM

## Installation & Lancement

### 1. Base de données
Créer une base de données MySQL nommée `diouf_sculpteur_db`.
```sql
CREATE DATABASE diouf_sculpteur_db;
```

### 2. Backend (Spring Boot)
Se rendre dans le dossier `backend` et lancer :
```bash
mvn spring-boot:run
```
L'API sera disponible sur `http://localhost:8080`.

### 3. Frontend (Angular)
Se rendre dans le dossier `frontend` et lancer :
```bash
npm start
```
Le site sera disponible sur `http://localhost:4200`.

## Contact
- **Artisan :** Ibrahima Diouf
- **Lieu :** Soumbédioune, Dakar, Sénégal
- **Téléphone :** +221 77 647 22 31
- **Email :** dioufsculpteur@gmail.com

---
*Réalisé avec ❤️ pour refléter la beauté et l'histoire de l'Afrique.*
