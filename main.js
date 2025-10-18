// HurryUp E-commerce JavaScript - Main functionality
// Handles cart management, animations, filters, and all interactive components

// Global variables and state management
let cart = JSON.parse(localStorage.getItem('hurryup-cart')) || [];
let products = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// Product data with comprehensive electronics catalog
const productData = [
    // Smartphones
    {
        id: 'iphone-15-pro-max',
        name: 'iPhone 15 Pro Max',
        price: 1199,
        category: 'smartphones',
        brand: 'apple',
        image: 'https://kimi-web-img.moonshot.cn/img/expertphotography.b-cdn.net/4b0f82f84f35c9657822adb31f8bc3f1f93cbb45.png',
        rating: 4.8,
        description: 'The ultimate iPhone experience with titanium design and A17 Pro chip',
        specs: ['6.7" Super Retina XDR', 'A17 Pro Chip', '256GB Storage', '48MP Camera'],
        inStock: true,
        featured: true
    },
    {
        id: 'samsung-galaxy-s24',
        name: 'Samsung Galaxy S24 Ultra',
        price: 999,
        category: 'smartphones',
        brand: 'samsung',
        image: 'https://kimi-web-img.moonshot.cn/img/pngimg.com/5ed365f13c60dabf7f01ea06c7001e6f26be6050.png',
        rating: 4.7,
        description: 'Galaxy AI with S Pen and 200MP camera system',
        specs: ['6.8" Dynamic AMOLED', 'Snapdragon 8 Gen 3', '512GB Storage', '200MP Camera'],
        inStock: true,
        featured: true
    },
    {
        id: 'google-pixel-8',
        name: 'Google Pixel 8 Pro',
        price: 899,
        category: 'smartphones',
        brand: 'google',
        image: 'https://kimi-web-img.moonshot.cn/img/www.masteringbox.com/5b7cebbc81ebe6e0ba1e0a982817a25653d232f8.jpeg',
        rating: 4.6,
        description: 'The best of Google AI with Magic Eraser and Photo Unblur',
        specs: ['6.7" LTPO OLED', 'Google Tensor G3', '128GB Storage', '50MP Camera'],
        inStock: true,
        featured: false
    },
    {
        id: 'oneplus-12',
        name: 'OnePlus 12',
        price: 799,
        category: 'smartphones',
        brand: 'oneplus',
        image: 'https://kimi-web-img.moonshot.cn/img/i.insider.com/412d8f88fe2a3bebcd29dfb1bff65ed310cf1a66',
        rating: 4.5,
        description: 'Flagship performance with Warp Charge 100W',
        specs: ['6.82" LTPO AMOLED', 'Snapdragon 8 Gen 3', '256GB Storage', '50MP Camera'],
        inStock: true,
        featured: false
    },
    {
        id: 'xiaomi-14',
        name: 'Xiaomi 14 Ultra',
        price: 1099,
        category: 'smartphones',
        brand: 'xiaomi',
        image: 'https://kimi-web-img.moonshot.cn/img/ronin.pk/f7b13ddeaf8eeeab2034f8987f63c977eb2e2569.jpg',
        rating: 4.7,
        description: 'Professional photography with Leica partnership',
        specs: ['6.73" LTPO AMOLED', 'Snapdragon 8 Gen 3', '512GB Storage', '50MP Quad Camera'],
        inStock: true,
        featured: false
    },
    
    // Laptops
    {
        id: 'macbook-pro-16',
        name: 'MacBook Pro 16"',
        price: 2499,
        category: 'laptops',
        brand: 'apple',
        image: 'https://kimi-web-img.moonshot.cn/img/cdn.thewirecutter.com/554c4eb52dbe4cfabbd28d00a112ed00ed110ece.jpg',
        rating: 4.9,
        description: 'Supercharged by M3 Pro chip for ultimate performance',
        specs: ['16.2" Liquid Retina XDR', 'M3 Pro Chip', '18GB RAM', '512GB SSD'],
        inStock: true,
        featured: true
    },
    {
        id: 'dell-xps-15',
        name: 'Dell XPS 15',
        price: 1799,
        category: 'laptops',
        brand: 'dell',
        image: 'https://kimi-web-img.moonshot.cn/img/cdn.gamerbraves.com/07726de3d68c7c07017f8bbc1ac1ceffa211d852.jpg',
        rating: 4.6,
        description: 'Premium ultrabook with OLED display',
        specs: ['15.6" OLED 4K', 'Intel Core i7', '16GB RAM', '1TB SSD'],
        inStock: true,
        featured: true
    },
    {
        id: 'asus-rog-strix',
        name: 'ASUS ROG Strix G15',
        price: 1899,
        category: 'laptops',
        brand: 'asus',
        image: 'https://kimi-web-img.moonshot.cn/img/i.redd.it/94f94ac3f4e06b227f39400334c8d37ba252bfa2.jpg',
        rating: 4.7,
        description: 'High-performance gaming with RGB lighting',
        specs: ['15.6" 240Hz FHD', 'AMD Ryzen 9', '32GB RAM', 'RTX 4070'],
        inStock: true,
        featured: true
    },
    {
        id: 'lenovo-thinkpad-x1',
        name: 'Lenovo ThinkPad X1 Carbon',
        price: 1599,
        category: 'laptops',
        brand: 'lenovo',
        image: 'https://kimi-web-img.moonshot.cn/img/www.juejinka.com/1ab7dab80902a23a5a61b2c80428568745571461.jpg',
        rating: 4.5,
        description: 'Business laptop with legendary durability',
        specs: ['14" 2.8K OLED', 'Intel Core i7', '16GB RAM', '1TB SSD'],
        inStock: true,
        featured: false
    },
    {
        id: 'hp-spectre-x360',
        name: 'HP Spectre x360',
        price: 1399,
        category: 'laptops',
        brand: 'hp',
        image: 'https://kimi-web-img.moonshot.cn/img/www.computerhope.com/9aed31809d5ebd5ad21d0ae3bb8e129d3bec5306.png',
        rating: 4.4,
        description: '2-in-1 convertible with premium design',
        specs: ['13.5" 3K2K Touch', 'Intel Core i7', '16GB RAM', '512GB SSD'],
        inStock: true,
        featured: false
    },
    
    // Audio
    {
        id: 'airpods-pro',
        name: 'AirPods Pro (2nd Gen)',
        price: 249,
        category: 'audio',
        brand: 'apple',
        image: 'https://kimi-web-img.moonshot.cn/img/www.beatsbydre.com/e48f998eeac0083bd6dde4af0bdb0998c080ce27.jpg',
        rating: 4.8,
        description: 'Adaptive Audio with premium sound quality',
        specs: ['Active Noise Cancellation', 'Spatial Audio', 'MagSafe Case', '6h Battery'],
        inStock: true,
        featured: true
    },
    {
        id: 'sony-wh1000xm5',
        name: 'Sony WH-1000XM5',
        price: 399,
        category: 'audio',
        brand: 'sony',
        image: 'https://kimi-web-img.moonshot.cn/img/www.masteringbox.com/5b7cebbc81ebe6e0ba1e0a982817a25653d232f8.jpeg',
        rating: 4.7,
        description: 'Industry-leading noise canceling headphones',
        specs: ['30h Battery Life', 'Quick Charge', 'Touch Controls', 'Multipoint Connection'],
        inStock: true,
        featured: true
    },
    {
        id: 'bose-quietcomfort',
        name: 'Bose QuietComfort Ultra',
        price: 429,
        category: 'audio',
        brand: 'bose',
        image: 'https://kimi-web-img.moonshot.cn/img/img.zcool.cn/02ff9b1f96b4857f0a85b386fbecdd0e25a9d90b.jpg',
        rating: 4.6,
        description: 'Immersive audio with spatialized sound',
        specs: ['Spatial Audio', 'CustomTune', '24h Battery', 'Premium Materials'],
        inStock: true,
        featured: false
    },
    {
        id: 'sennheiser-hd660s',
        name: 'Sennheiser HD 660S2',
        price: 599,
        category: 'audio',
        brand: 'sennheiser',
        image: 'https://kimi-web-img.moonshot.cn/img/steveburrow.com/508f9fbba7e0736511e9fd9b81bce01a08eccf9a.jpg',
        rating: 4.8,
        description: 'Audiophile-grade open-back headphones',
        specs: ['Open-Back Design', '38mm Drivers', '300Ω Impedance', 'Balanced Sound'],
        inStock: true,
        featured: false
    },
    {
        id: 'jbl-flip-6',
        name: 'JBL Flip 6',
        price: 129,
        category: 'audio',
        brand: 'jbl',
        image: 'https://kimi-web-img.moonshot.cn/img/www.flow-ever.com/b6160944ec5cb490f909b4f57a63fd1eb87ca4de.jpg',
        rating: 4.5,
        description: 'Portable waterproof speaker with powerful sound',
        specs: ['IP67 Waterproof', '12h Battery', 'PartyBoost', 'USB-C Charging'],
        inStock: true,
        featured: false
    },
    
    // Gaming
    {
        id: 'ps5-console',
        name: 'PlayStation 5',
        price: 499,
        category: 'gaming',
        brand: 'sony',
        image: 'https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/06fc86e7eb0784d8484a4e9fee110dc3d879e66e.jpg',
        rating: 4.8,
        description: 'Next-gen gaming with ultra-high speed SSD',
        specs: ['AMD Zen 2 CPU', '16GB GDDR6', '825GB SSD', '4K Gaming'],
        inStock: true,
        featured: true
    },
    {
        id: 'xbox-series-x',
        name: 'Xbox Series X',
        price: 499,
        category: 'gaming',
        brand: 'microsoft',
        image: 'https://kimi-web-img.moonshot.cn/img/us.maxgaming.com/d58c720a9c141e4face68fdfad7a748263c1ab28.jpg',
        rating: 4.7,
        description: 'Most powerful Xbox ever created',
        specs: ['AMD Zen 2 CPU', '16GB GDDR6', '1TB SSD', '4K @ 120fps'],
        inStock: true,
        featured: true
    },
    {
        id: 'nintendo-switch-oled',
        name: 'Nintendo Switch OLED',
        price: 349,
        category: 'gaming',
        brand: 'nintendo',
        image: 'https://kimi-web-img.moonshot.cn/img/i.rtings.com/1ba266d47a14042eee57640409164f2abaadaa61.jpg',
        rating: 4.6,
        description: 'Portable gaming with vibrant OLED screen',
        specs: ['7" OLED Display', '64GB Storage', 'Enhanced Audio', 'Wide Adjustable Stand'],
        inStock: true,
        featured: false
    },
    {
        id: 'gaming-keyboard-rgb',
        name: 'Mechanical Gaming Keyboard',
        price: 159,
        category: 'gaming',
        brand: 'razer',
        image: 'https://kimi-web-img.moonshot.cn/img/www.meetion.com/5a46f8aad5ca23d78d23c84a43cdcf9ea0dd31b1.png',
        rating: 4.5,
        description: 'RGB mechanical keyboard with tactile switches',
        specs: ['Mechanical Switches', 'RGB Backlighting', 'Programmable Keys', 'USB-C Connection'],
        inStock: true,
        featured: false
    },
    {
        id: 'wireless-gaming-mouse',
        name: 'Wireless Gaming Mouse',
        price: 89,
        category: 'gaming',
        brand: 'logitech',
        image: 'https://kimi-web-img.moonshot.cn/img/www.richiecannata.com/ed6ba031d384212ac3879fefe86720382a01f89e.jpg',
        rating: 4.4,
        description: 'Ultra-lightweight wireless gaming mouse',
        specs: ['HERO 25K Sensor', 'Lightweight Design', 'RGB Lighting', '70h Battery'],
        inStock: true,
        featured: false
    },
    
    // Additional Products
    {
        id: 'smart-home-hub',
        name: 'Smart Home Hub',
        price: 179,
        category: 'smart-home',
        brand: 'amazon',
        image: 'https://kimi-web-img.moonshot.cn/img/design-milk.com/ce2d56e1619791b93ae403532857ba71d61e28a6.jpg',
        rating: 4.3,
        description: 'Control your entire smart home ecosystem',
        specs: ['Voice Control', 'App Integration', 'Automation', 'Security Features'],
        inStock: true,
        featured: true
    },
    {
        id: 'power-bank',
        name: 'Premium Power Bank',
        price: 89,
        category: 'accessories',
        brand: 'anker',
        image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/3ddad148744e9c957679a43b6155be8333552b3a.jpeg',
        rating: 4.6,
        description: '20,000mAh fast charging portable battery',
        specs: ['20,000mAh Capacity', 'Fast Charging', 'Multiple Ports', 'LED Display'],
        inStock: true,
        featured: true
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    products = [...productData];
    filteredProducts = [...products];
    
    initializeApp();
    updateCartCount();
    
    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'products.html':
            initializeProductsPage();
            break;
        case 'cart.html':
            initializeCartPage();
            break;
    }
});

// Initialize core application features
function initializeApp() {
    // Initialize search functionality
    const searchInputs = document.querySelectorAll('#searchInput, #mobileSearchInput');
    searchInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', debounce(handleSearch, 300));
        }
    });
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize scroll animations
    initializeScrollAnimations();
}

// Initialize home page specific features
function initializeHomePage() {
    initializeHeroAnimations();
    initializeFeaturedCarousel();
    initializeParticleBackground();
    initializeCounters();
}

// Initialize hero section animations
function initializeHeroAnimations() {
    // Typewriter effect for hero headline
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Discover Premium Electronics',
                'Experience Next-Gen Technology',
                'Upgrade Your Digital Life'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Initialize featured products carousel
function initializeFeaturedCarousel() {
    if (document.getElementById('featuredCarousel')) {
        new Splide('#featuredCarousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1,
                },
                1024: {
                    perPage: 2,
                }
            }
        }).mount();
    }
}

// Initialize particle background using p5.js
function initializeParticleBackground() {
    if (document.getElementById('particles-canvas')) {
        new p5(function(p) {
            let particles = [];
            
            p.setup = function() {
                const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                canvas.parent('particles-canvas');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        size: p.random(2, 6),
                        opacity: p.random(0.3, 0.8)
                    });
                }
            };
            
            p.draw = function() {
                p.clear();
                
                // Update and draw particles
                particles.forEach(particle => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                    
                    // Draw particle
                    p.fill(255, 107, 53, particle.opacity * 255);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                });
                
                // Draw connections
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        if (dist < 100) {
                            p.stroke(255, 107, 53, (1 - dist / 100) * 50);
                            p.strokeWeight(1);
                            p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        }
                    }
                }
            };
            
            p.windowResized = function() {
                p.resizeCanvas(p.windowWidth, p.windowHeight);
            };
        });
    }
}

// Initialize counter animations
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// Animate counter numbers
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    
    function updateCounter() {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Initialize products page
function initializeProductsPage() {
    loadProducts();
    initializeFilters();
    
    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        document.getElementById(category).checked = true;
        applyFilters();
    }
}

// Load and display products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    if (currentPage === 1) {
        productsGrid.innerHTML = '';
    }
    
    productsToShow.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        productCard.classList.add('fade-in');
        productsGrid.appendChild(productCard);
    });
    
    updateResultsCount();
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openProductModal(product);
    
    const stars = generateStarRating(product.rating);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
        <div class="p-6">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-gray-500 uppercase tracking-wide">${product.brand}</span>
                <div class="rating">
                    ${stars}
                </div>
            </div>
            <h3 class="font-bold text-xl mb-2">${product.name}</h3>
            <p class="text-gray-600 mb-4 text-sm">${product.description}</p>
            <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-gray-900">$${product.price}</span>
                <button class="btn-primary" onclick="event.stopPropagation(); addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">★</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="star">☆</span>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="star empty">☆</span>';
    }
    
    return stars;
}

// Initialize product filters
function initializeFilters() {
    // Price range slider
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', updatePriceRange);
    }
}

// Update price range display
function updatePriceRange() {
    const priceRange = document.getElementById('priceRange');
    const maxPriceDisplay = document.getElementById('maxPrice');
    if (priceRange && maxPriceDisplay) {
        maxPriceDisplay.textContent = `$${priceRange.value}`;
        applyFilters();
    }
}

// Apply all active filters
function applyFilters() {
    const categories = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value)
        .filter(value => ['smartphones', 'laptops', 'audio', 'gaming', 'smart-home', 'accessories'].includes(value));
    
    const brands = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value)
        .filter(value => ['apple', 'samsung', 'sony', 'asus', 'dell', 'hp', 'razer', 'logitech', 'nintendo', 'microsoft', 'google', 'oneplus', 'xiaomi', 'anker', 'amazon', 'bose', 'sennheiser', 'jbl'].includes(value));
    
    const ratings = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => parseInt(cb.value))
        .filter(value => !isNaN(value));
    
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 3000);
    
    // Filter products
    filteredProducts = products.filter(product => {
        const categoryMatch = categories.length === 0 || categories.includes(product.category);
        const brandMatch = brands.length === 0 || brands.includes(product.brand);
        const priceMatch = product.price <= maxPrice;
        const ratingMatch = ratings.length === 0 || ratings.some(rating => product.rating >= rating);
        
        return categoryMatch && brandMatch && priceMatch && ratingMatch;
    });
    
    currentPage = 1;
    loadProducts();
    updateActiveFilters();
}

// Update active filters display
function updateActiveFilters() {
    const activeFiltersContainer = document.getElementById('activeFilters');
    if (!activeFiltersContainer) return;
    
    activeFiltersContainer.innerHTML = '';
    
    const checkedBoxes = document.querySelectorAll('input[type="checkbox"]:checked');
    
    checkedBoxes.forEach(checkbox => {
        const chip = document.createElement('div');
        chip.className = 'filter-chip';
        chip.innerHTML = `
            ${checkbox.nextElementSibling.textContent.split(' (')[0]}
            <button onclick="removeFilter('${checkbox.id}')">&times;</button>
        `;
        activeFiltersContainer.appendChild(chip);
    });
}

// Remove specific filter
function removeFilter(checkboxId) {
    const checkbox = document.getElementById(checkboxId);
    if (checkbox) {
        checkbox.checked = false;
        applyFilters();
    }
}

// Clear all filters
function clearAllFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.value = 3000;
        updatePriceRange();
    }
    
    applyFilters();
}

// Sort products
function sortProducts() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;
    
    const sortBy = sortSelect.value;
    
    switch(sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id.localeCompare(a.id));
            break;
        default:
            filteredProducts.sort((a, b) => b.featured - a.featured || a.price - b.price);
    }
    
    currentPage = 1;
    loadProducts();
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = filteredProducts.length;
    }
}

// Load more products
function loadMoreProducts() {
    currentPage++;
    loadProducts();
}

// Open product modal
function openProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) return;
    
    modalTitle.textContent = product.name;
    modalBody.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <img src="${product.image}" alt="${product.name}" class="w-full h-80 object-cover rounded-lg">
            </div>
            <div>
                <div class="flex items-center mb-4">
                    <span class="text-sm text-gray-500 uppercase tracking-wide mr-4">${product.brand}</span>
                    <div class="rating">
                        ${generateStarRating(product.rating)}
                    </div>
                    <span class="ml-2 text-gray-600">(${product.rating})</span>
                </div>
                <h2 class="font-display text-3xl font-bold mb-4">${product.name}</h2>
                <p class="text-gray-600 mb-6">${product.description}</p>
                <div class="mb-6">
                    <h4 class="font-semibold mb-2">Specifications:</h4>
                    <ul class="list-disc list-inside text-gray-600">
                        ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                    </ul>
                </div>
                <div class="flex items-center justify-between mb-6">
                    <span class="text-3xl font-bold text-gray-900">$${product.price}</span>
                    <span class="text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}">
                        ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>
                <button class="btn-primary w-full" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}'); closeModal();">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Initialize cart page
function initializeCartPage() {
    displayCartItems();
    loadRecommendedProducts();
}

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const orderSummary = document.getElementById('orderSummary');
    
    if (!cartItemsContainer || !emptyCart || !orderSummary) return;
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        orderSummary.style.display = 'none';
        return;
    }
    
    cartItemsContainer.style.display = 'block';
    emptyCart.style.display = 'none';
    orderSummary.style.display = 'block';
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItem);
    });
    
    updateOrderSummary();
}

// Create cart item element
function createCartItemElement(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item flex items-center space-x-6';
    
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-lg">
        <div class="flex-1">
            <h3 class="font-bold text-xl mb-2">${item.name}</h3>
            <p class="text-gray-400 mb-2">Premium Electronics</p>
            <p class="text-2xl font-bold text-orange-400">$${item.price}</p>
        </div>
        <div class="flex items-center space-x-4">
            <div class="quantity-control">
                <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity('${item.id}', this.value)">
                <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <button class="btn-danger" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
    `;
    
    return cartItem;
}

// Update cart item quantity
function updateQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity);
    
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity = quantity;
        saveCart();
        displayCartItems();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCartItems();
    updateCartCount();
    
    // Show removal animation
    anime({
        targets: '.cart-item',
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 300,
        easing: 'easeInOutQuad',
        complete: function() {
            displayCartItems();
        }
    });
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 15; // Free shipping over $100
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    // Update cart page summary
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    
    // Update checkout page summary
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutShipping = document.getElementById('checkoutShipping');
    const checkoutTax = document.getElementById('checkoutTax');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutShipping) checkoutShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

// Load recommended products
function loadRecommendedProducts() {
    const recommendedGrid = document.getElementById('recommendedGrid');
    if (!recommendedGrid) return;
    
    // Get random products not in cart
    const cartIds = cart.map(item => item.id);
    const availableProducts = products.filter(product => !cartIds.includes(product.id));
    const recommended = availableProducts.sort(() => 0.5 - Math.random()).slice(0, 4);
    
    recommendedGrid.innerHTML = '';
    
    recommended.forEach(product => {
        const card = document.createElement('div');
        card.className = 'recommended-card';
        card.onclick = () => {
            window.location.href = `products.html?id=${product.id}`;
        };
        
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h4 class="font-semibold mb-2">${product.name}</h4>
            <p class="text-orange-400 font-bold">$${product.price}</p>
        `;
        
        recommendedGrid.appendChild(card);
    });
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) return;
    
    const cartContent = document.getElementById('cartContent');
    const checkoutForm = document.getElementById('checkoutForm');
    const recommendedProducts = document.getElementById('recommendedProducts');
    
    if (cartContent) cartContent.style.display = 'none';
    if (recommendedProducts) recommendedProducts.style.display = 'none';
    if (checkoutForm) checkoutForm.classList.add('active');
    
    // Update progress steps
    updateProgressSteps(2);
}

// Back to cart
function backToCart() {
    const cartContent = document.getElementById('cartContent');
    const checkoutForm = document.getElementById('checkoutForm');
    const recommendedProducts = document.getElementById('recommendedProducts');
    
    if (cartContent) cartContent.style.display = 'block';
    if (recommendedProducts) recommendedProducts.style.display = 'block';
    if (checkoutForm) checkoutForm.classList.remove('active');
    
    // Update progress steps
    updateProgressSteps(1);
}

// Update progress steps
function updateProgressSteps(step) {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((stepEl, index) => {
        stepEl.classList.remove('active', 'completed');
        if (index + 1 < step) {
            stepEl.classList.add('completed');
        } else if (index + 1 === step) {
            stepEl.classList.add('active');
        }
    });
}

// Handle checkout form submission
function handleCheckout() {
    const shippingForm = document.getElementById('shippingForm');
    const paymentForm = document.getElementById('paymentForm');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            if (placeOrderBtn) {
                placeOrderBtn.innerHTML = '<span class="loading"></span> Processing...';
                placeOrderBtn.disabled = true;
            }
            
            // Simulate order processing
            setTimeout(() => {
                completeOrder();
            }, 2000);
        });
    }
}

// Complete order
function completeOrder() {
    const checkoutForm = document.getElementById('checkoutForm');
    const successMessage = document.getElementById('successMessage');
    
    if (checkoutForm) checkoutForm.style.display = 'none';
    if (successMessage) successMessage.classList.add('active');
    
    // Update progress steps
    updateProgressSteps(3);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Reset forms
    const shippingForm = document.getElementById('shippingForm');
    const paymentForm = document.getElementById('paymentForm');
    if (shippingForm) shippingForm.reset();
    if (paymentForm) paymentForm.reset();
}

// Apply promo code
function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    if (!promoInput) return;
    
    const code = promoInput.value.trim().toUpperCase();
    const validCodes = {
        'SAVE10': 0.1,
        'WELCOME20': 0.2,
        'TECH15': 0.15
    };
    
    if (validCodes[code]) {
        showNotification(`Promo code applied! ${Math.round(validCodes[code] * 100)}% off`, 'success');
        promoInput.value = '';
        // Apply discount to total (implementation would modify the total calculation)
    } else if (code) {
        showNotification('Invalid promo code', 'error');
    }
}

// Cart management functions
function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${name} added to cart!`, 'success');
    
    // Add animation to cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        anime({
            targets: cartIcon,
            scale: [1, 1.2, 1],
            duration: 300,
            easing: 'easeInOutQuad'
        });
    }
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCount.style.display = 'flex';
        } else {
            cartCount.style.display = 'none';
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('hurryup-cart', JSON.stringify(cart));
}

// Search functionality
function handleSearch(event) {
    const query = event.target.value.toLowerCase().trim();
    
    if (query === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    }
    
    currentPage = 1;
    loadProducts();
}

// Mobile menu functionality
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Initialize mobile menu
function initializeMobileMenu() {
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function scrollToFeatured() {
    const featuredSection = document.getElementById('featuredProducts');
    if (featuredSection) {
        featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleView() {
    // Toggle between grid and list view (implementation for future enhancement)
    showNotification('View toggled!', 'info');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 px-6 py-3 rounded-lg text-white font-semibold transform translate-x-full transition-transform duration-300`;
    
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-600');
            break;
        case 'error':
            notification.classList.add('bg-red-600');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-600');
            break;
        default:
            notification.classList.add('bg-blue-600');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize checkout form handling
document.addEventListener('DOMContentLoaded', function() {
    handleCheckout();
    
    // Format card number input
    const cardInput = document.querySelector('input[placeholder*="1234 5678"]');
    if (cardInput) {
        cardInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // Format expiry date input
    const expiryInput = document.querySelector('input[placeholder*="MM/YY"]');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
});