// ========================================
// LOADER
// ========================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);
});

// ========================================
// CUSTOM CURSOR
// ========================================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
    cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

document.querySelectorAll('a, button, .product-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFollower.style.transform = 'scale(1.5)';
        cursorFollower.style.borderColor = '#ff6b6b';
    });
    el.addEventListener('mouseleave', () => {
        cursorFollower.style.transform = 'scale(1)';
        cursorFollower.style.borderColor = '#4ecdc4';
    });
});

// ========================================
// PARTICLE BACKGROUND
// ========================================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createParticles() {
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 1,
            speedY: (Math.random() - 0.5) * 1,
            color: `rgba(78, 205, 196, ${Math.random() * 0.5})`
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
    });
    
    requestAnimationFrame(animateParticles);
}

resizeCanvas();
createParticles();
animateParticles();
window.addEventListener('resize', resizeCanvas);

// ========================================
// SCROLL ANIMATIONS
// ========================================
const scrollElements = document.querySelectorAll('.stat-card, .product-card, .dashboard-card, .info-card');

function checkScroll() {
    scrollElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        if (isVisible) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkScroll);
checkScroll();

// ========================================
// COUNTER ANIMATION
// ========================================
const counters = document.querySelectorAll('.stat-number');
let counted = false;

function startCounters() {
    if (counted) return;
    
    counters.forEach(counter => {
        const target = parseInt(counter.parentElement.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.floor(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
    counted = true;
}

window.addEventListener('scroll', () => {
    const statsSection = document.getElementById('stats');
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        startCounters();
    }
});

// ========================================
// PRODUCT DATA
// ========================================
const products = [
    { id: 1, name: "Wireless Headphones", category: "electronics", price: 99.99, rating: 4.5, icon: "🎧" },
    { id: 2, name: "Smart Watch Ultra", category: "electronics", price: 199.99, rating: 4.7, icon: "⌚" },
    { id: 3, name: "Premium T-Shirt", category: "clothing", price: 29.99, rating: 4.2, icon: "👕" },
    { id: 4, name: "Leather Jacket", category: "clothing", price: 149.99, rating: 4.8, icon: "🧥" },
    { id: 5, name: "Sunglasses Pro", category: "accessories", price: 49.99, rating: 4.3, icon: "🕶️" },
    { id: 6, name: "Gaming Mouse", category: "electronics", price: 59.99, rating: 4.4, icon: "🖱️" },
    { id: 7, name: "Backpack", category: "accessories", price: 79.99, rating: 4.6, icon: "🎒" },
    { id: 8, name: "Smart Speaker", category: "electronics", price: 129.99, rating: 4.5, icon: "🔊" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

function renderProducts() {
    let filtered = [...products];
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    if (searchQuery) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }
    
    const grid = document.getElementById('productsGrid');
    
    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-message">No products found</div>';
        return;
    }
    
    grid.innerHTML = filtered.map(product => `
        <div class="product-card scroll-animate">
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <div class="product-category">${product.category.toUpperCase()}</div>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} ${product.rating}</div>
            <button class="add-to-cart" data-id="${product.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            addToCart(id);
        });
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.innerText = '$0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <div>$${item.price} x ${item.quantity}</div>
            </div>
            <div>
                <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = `$${total.toFixed(2)}`;
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== id);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        });
    });
}

function showNotification(msg) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// ========================================
// FILTER & SORT EVENT LISTENERS
// ========================================
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderProducts();
    });
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
});

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
const searchIcon = document.getElementById('searchIcon');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const closeSearch = document.getElementById('closeSearch');

searchIcon.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchQuery = '';
    renderProducts();
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// ========================================
// CART SIDEBAR
// ========================================
const cartIcon = document.querySelector('.cart-icon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');

cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    updateCartUI();
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Cart is empty!');
        return;
    }
    showNotification('Order placed successfully! 🎉');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    cartSidebar.classList.remove('open');
});

// ========================================
// CHART.JS DASHBOARD
// ========================================
const ctx2 = document.getElementById('salesChart').getContext('2d');
new Chart(ctx2, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Sales ($)',
            data: [1200, 1900, 3000, 2500, 4200, 5100],
            borderColor: '#ff6b6b',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { labels: { color: 'white' } }
        },
        scales: {
            y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
            x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
        }
    }
});

// ========================================
// CONTACT FORM
// ========================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const msg = document.getElementById('contactMsg').value;
    
    if (!name || !email || !msg) {
        showNotification('Please fill all fields!');
        return;
    }
    
    showNotification('Message sent successfully! 🎉');
    e.target.reset();
});

// ========================================
// BACK TO TOP
// ========================================
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// MOBILE MENU
// ========================================
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = '#0a0a0a';
        navLinks.style.padding = '2rem';
        navLinks.style.gap = '1rem';
    }
});

// ========================================
// INITIAL RENDER
// ========================================
renderProducts();
updateCartUI();

console.log('🔥 Task 5 - KHATARNAAK Final Project Loaded! 🔥');