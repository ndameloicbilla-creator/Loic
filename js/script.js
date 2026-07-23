// Données des voitures par région
const carsData = {
    belgique: [
        {
            id: 1,
            title: 'BMW Série 3',
            year: 2020,
            km: 45000,
            price: 28500,
            image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
            description: 'BMW Série 3 Berline - Moteur: 2.0L TwinPower Turbo - 8 vitesses automatique - État impeccable'
        },
        {
            id: 2,
            title: 'Volkswagen Golf',
            year: 2019,
            km: 62000,
            price: 16900,
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop',
            description: 'Volkswagen Golf 7 - 1.4 TSI - Consommation réduite - Entretien complet à jour'
        },
        {
            id: 3,
            title: 'Audi A4',
            year: 2021,
            km: 32000,
            price: 35200,
            image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&h=300&fit=crop',
            description: 'Audi A4 Avant - 2.0 TDI - Quattro - Toit panoramique - Navigation premium'
        },
        {
            id: 4,
            title: 'Mercedes-Benz C-Class',
            year: 2020,
            km: 55000,
            price: 32800,
            image: 'https://images.unsplash.com/photo-1578584425555-151f3ee1b1d8?w=400&h=300&fit=crop',
            description: 'Mercedes-Benz C-Class - 1.5 Turbo - Cuir premium - Système audio Harman Kardon'
        }
    ],
    usa: [
        {
            id: 5,
            title: 'Chevrolet Camaro',
            year: 2019,
            km: 58000,
            price: 22500,
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop',
            description: 'Chevrolet Camaro SS - V8 6.2L - 455 ch - Capote automatique - État musclé'
        },
        {
            id: 6,
            title: 'Ford Mustang',
            year: 2020,
            km: 41000,
            price: 28900,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
            description: 'Ford Mustang GT - V8 5.0L - 460 ch - Intérieur cuir - Système audio premium'
        },
        {
            id: 7,
            title: 'Tesla Model 3',
            year: 2021,
            km: 28000,
            price: 42000,
            image: 'https://images.unsplash.com/photo-1560958089-b8a63019894a?w=400&h=300&fit=crop',
            description: 'Tesla Model 3 Long Range - 510 km d\'autonomie - Autopilot - Supercharging gratuit'
        },
        {
            id: 8,
            title: 'Dodge Challenger',
            year: 2020,
            km: 52000,
            price: 26500,
            image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop',
            description: 'Dodge Challenger R/T - V8 5.7L - 370 ch - Performance exhaust - Design classique'
        }
    ],
    emirates: [
        {
            id: 9,
            title: 'Rolls-Royce Ghost',
            year: 2021,
            km: 15000,
            price: 185000,
            image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=400&h=300&fit=crop',
            description: 'Rolls-Royce Ghost - Moteur V12 - Luxe absolu - Intérieur prestige personnalisé'
        },
        {
            id: 10,
            title: 'Ferrari F8 Tributo',
            year: 2022,
            km: 8000,
            price: 275000,
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692cd0e44?w=400&h=300&fit=crop',
            description: 'Ferrari F8 Tributo - V12 turbo - 710 ch - Performance extrême - État neuf'
        },
        {
            id: 11,
            title: 'Lamborghini Urus',
            year: 2022,
            km: 12000,
            price: 198000,
            image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop',
            description: 'Lamborghini Urus - V8 turbo - 650 ch - SUV ultra-luxe - Intérieur cuir Nappa'
        },
        {
            id: 12,
            title: 'Bentley Continental',
            year: 2021,
            km: 22000,
            price: 156000,
            image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=400&h=300&fit=crop',
            description: 'Bentley Continental GT - W12 - 635 ch - Confort ultime - Navigation premium'
        }
    ]
};

// Élément du DOM du modal
const modal = document.getElementById('carModal');
const closeBtn = document.querySelector('.close');

// Fonction pour afficher les voitures
function displayCars(region) {
    const container = document.getElementById(`${region}-cars`);
    const cars = carsData[region];
    
    container.innerHTML = cars.map(car => `
        <div class="car-card" onclick="openModal('${car.title}', ${car.price}, '${car.image}', '${car.description}')">
            <img src="${car.image}" alt="${car.title}" class="car-image">
            <div class="car-info">
                <h3 class="car-title">${car.title}</h3>
                <div class="car-details">
                    <p><strong>Année:</strong> ${car.year}</p>
                    <p><strong>Kilométrage:</strong> ${car.km.toLocaleString()} km</p>
                </div>
                <div class="car-price">${car.price.toLocaleString()}€</div>
                <div class="car-actions">
                    <button class="btn-view">Voir détails</button>
                    <button class="btn-contact">Contacter</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Fonction pour ouvrir le modal
function openModal(title, price, image, description) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPrice').textContent = `${price.toLocaleString()}€`;
    document.getElementById('modalImage').src = image;
    document.getElementById('modalDescription').textContent = description;
    modal.style.display = 'block';
}

// Fermer le modal
closeBtn.onclick = function() {
    modal.style.display = 'none';
}

// Fermer le modal en cliquant en dehors
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Afficher toutes les voitures au chargement
window.addEventListener('DOMContentLoaded', function() {
    displayCars('belgique');
    displayCars('usa');
    displayCars('emirates');
    
    // Menu hamburger
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Gestion de la recherche
    const searchBtn = document.querySelector('.btn-search');
    searchBtn.addEventListener('click', handleSearch);
});

// Fonction de recherche
function handleSearch() {
    const searchInput = document.querySelector('.search-input').value.toLowerCase();
    const countryFilter = document.querySelectorAll('.search-filter')[0].value;
    const priceFilter = document.querySelectorAll('.search-filter')[1].value;
    
    // Logique de filtrage simple (à développer selon besoins)
    console.log('Recherche:', searchInput, countryFilter, priceFilter);
}

// Gestion du formulaire de contact
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Merci de votre message ! Nous vous répondrons rapidement.');
        contactForm.reset();
    });
}

// Animation au scroll
window.addEventListener('scroll', function() {
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            card.style.opacity = '1';
        }
    });
});