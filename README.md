# 🚗 AutoVente - Site de Vente de Voitures d'Occasion

Site professionnel de vente de voitures d'occasion avec une sélection premium de véhicules en Belgique, USA et Émirats Arabes Unis.

## ✨ Caractéristiques

- **🌍 3 Régions Principales**
  - 🇧🇪 Belgique
  - 🇺🇸 USA
  - 🇦🇪 Émirats Arabes Unis

- **📱 Design Responsive**
  - Optimisé pour desktop, tablette et mobile
  - Navigation fluide et intuitive
  - Interface moderne et professionnelle

- **🔍 Fonctionnalités**
  - Galerie de voitures avec photos
  - Affichage des prix et détails
  - Système de recherche et filtrage
  - Modal de détails pour chaque voiture
  - Formulaire de contact
  - Liens de réservation

- **🎨 Design Premium**
  - Gradient colors modernes
  - Animations fluides
  - Typography professionnelle
  - Icônes Font Awesome

## 📁 Structure du Projet

```
Loic/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles globaux
├── js/
│   └── script.js       # Logique JavaScript
└── README.md           # Documentation
```

## 🚀 Guide d'Utilisation

### Installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/ndameloicbilla-creator/Loic.git
   cd Loic
   ```

2. **Ouvrir le site**
   - Double-cliquez sur `index.html` pour ouvrir dans le navigateur
   - Ou utilisez un serveur local :
   ```bash
   # Avec Python 3
   python -m http.server 8000
   
   # Avec Node.js (http-server)
   npx http-server
   ```

3. **Accéder au site**
   - Ouvrez votre navigateur et allez à `http://localhost:8000`

## 📝 Contenu des Voitures

Chaque région contient une sélection de véhicules avec :
- **Photos haute qualité** (provenant d'Unsplash)
- **Informations détaillées** : année, kilométrage, moteur
- **Prix compétitifs** affichés clairement
- **Description complète** et caractéristiques

### Exemples Belgique
- BMW Série 3 - 28 500€
- Volkswagen Golf - 16 900€
- Audi A4 - 35 200€
- Mercedes-Benz C-Class - 32 800€

### Exemples USA
- Chevrolet Camaro - 22 500€
- Ford Mustang - 28 900€
- Tesla Model 3 - 42 000€
- Dodge Challenger - 26 500€

### Exemples Émirats Arabes
- Rolls-Royce Ghost - 185 000€
- Ferrari F8 Tributo - 275 000€
- Lamborghini Urus - 198 000€
- Bentley Continental - 156 000€

## 🛠️ Personnalisation

### Modifier les Voitures

Éditez le fichier `js/script.js` et modifiez l'objet `carsData` :

```javascript
const carsData = {
    belgique: [
        {
            id: 1,
            title: 'Nom de la voiture',
            year: 2023,
            km: 50000,
            price: 25000,
            image: 'URL-de-l-image',
            description: 'Description détaillée'
        }
    ]
};
```

### Changer les Couleurs
Modifiez les gradients et couleurs dans `css/style.css` :
- Couleur primaire : `#667eea`
- Couleur secondaire : `#764ba2`
- Couleur accent : `#ffc107`

### Ajouter du Contenu
- **Téléphone** : Ligne 190 du HTML
- **Email** : Ligne 195 du HTML
- **Adresse** : Ligne 200 du HTML

## 🔗 Onglets de Navigation

1. **Accueil** - Hero section avec CTA
2. **Belgique** - Voitures belges
3. **USA** - Véhicules américains
4. **Émirats** - Voitures de luxe EAU
5. **Contact** - Formulaire et informations

## 📱 Responsive Design

- **Desktop** : 1200px+ - Layout complet
- **Tablette** : 768px-1199px - Grille adaptée
- **Mobile** : <768px - Colonne unique

## 👨‍💻 Fonctionnalités JavaScript

- ✅ Affichage dynamique des voitures
- ✅ Modal de détails interactif
- ✅ Menu hamburger mobile
- ✅ Formulaire de contact
- ✅ Animations au scroll
- ✅ Recherche et filtrage (à développer)

## 🌐 Intégrations Externes

- **Font Awesome 6.4** - Icônes
- **Google Fonts** - Typographie (Segoe UI)
- **Unsplash** - Images de voitures

## 🚀 Accès au Site

Votre site est maintenant en ligne sur GitHub Pages :
- **URL** : `https://ndameloicbilla-creator.github.io/Loic/`

---

**Créé avec ❤️ pour le commerce automobile** 🚗