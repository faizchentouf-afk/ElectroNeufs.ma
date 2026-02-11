// Category Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const categoryHeaders = document.querySelectorAll('.category-header');
    
    categoryHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const categoryItem = this.parentElement;
            const subcategoryList = categoryItem.querySelector('.subcategory-list');
            const toggle = this.querySelector('.category-toggle');
            
            // Close all other menus
            document.querySelectorAll('.category-header').forEach(h => {
                if (h !== this && h.classList.contains('active')) {
                    h.classList.remove('active');
                    h.parentElement.querySelector('.subcategory-list').classList.remove('show');
                    h.querySelector('.category-toggle').textContent = '▶';
                }
            });
            
            // Toggle current menu
            this.classList.toggle('active');
            subcategoryList.classList.toggle('show');
            
            if (this.classList.contains('active')) {
                toggle.textContent = '▼';
            } else {
                toggle.textContent = '▶';
            }
        });
    });

    // Active Subcategory
    const subcategoryLinks = document.querySelectorAll('.subcategory-list a');
    subcategoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            subcategoryLinks.forEach(l => l.classList.remove('active-sub'));
            this.classList.add('active-sub');
        });
    });
});

// Shopping Cart
let cartCount = 0;
const cartBadge = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.btn-add-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Increment cart
        cartCount++;
        cartBadge.textContent = cartCount;
        
        // Button feedback
        const originalText = this.textContent;
        this.textContent = '✓ Ajouté';
        this.style.background = '#00A86B';
        
        // Animate cart icon
        const cartIcon = document.querySelector('.header-icon.cart');
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);
        
        // Reset button
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
        
        // Show notification (optional)
        showNotification('Produit ajouté au panier !');
    });
});

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: #00A86B;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .active-sub {
        background: #E8F4FD !important;
        color: var(--primary-color) !important;
        font-weight: 600 !important;
    }
`;
document.head.appendChild(style);

// Product Filters
const filterPrice = document.getElementById('filter-price');
const filterBrand = document.getElementById('filter-brand');
const filterCapacity = document.getElementById('filter-capacity');
const filterEnergy = document.getElementById('filter-energy');

if (filterPrice) {
    [filterPrice, filterBrand, filterCapacity, filterEnergy].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function applyFilters() {
    const products = document.querySelectorAll('.product-card');
    const selectedBrand = filterBrand ? filterBrand.value : '';
    const selectedPrice = filterPrice ? filterPrice.value : '';
    const selectedCapacity = filterCapacity ? filterCapacity.value : '';
    
    products.forEach(product => {
        let show = true;
        
        // Brand filter
        if (selectedBrand) {
            const productBrand = product.getAttribute('data-brand');
            if (productBrand !== selectedBrand) {
                show = false;
            }
        }
        
        // Price filter
        if (selectedPrice) {
            const productPrice = parseInt(product.getAttribute('data-price'));
            const [min, max] = selectedPrice.split('-').map(p => p.replace('+', ''));
            
            if (max) {
                if (productPrice < parseInt(min) || productPrice > parseInt(max)) {
                    show = false;
                }
            } else {
                if (productPrice < parseInt(min)) {
                    show = false;
                }
            }
        }
        
        // Capacity filter
        if (selectedCapacity) {
            const productCapacity = parseInt(product.getAttribute('data-capacity'));
            const [min, max] = selectedCapacity.split('-').map(c => c.replace('+', ''));
            
            if (max) {
                if (productCapacity < parseInt(min) || productCapacity > parseInt(max)) {
                    show = false;
                }
            } else {
                if (productCapacity < parseInt(min)) {
                    show = false;
                }
            }
        }
        
        // Show/hide product
        if (show) {
            product.style.display = 'block';
            setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'scale(1)';
            }, 10);
        } else {
            product.style.opacity = '0';
            product.style.transform = 'scale(0.9)';
            setTimeout(() => {
                product.style.display = 'none';
            }, 300);
        }
    });
    
    // Add transition
    products.forEach(product => {
        product.style.transition = 'opacity 0.3s, transform 0.3s';
    });
}

// Load More Button
const loadMoreBtn = document.getElementById('load-more');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
        this.textContent = 'Chargement...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = 'Charger plus de produits';
            this.disabled = false;
            showNotification('Tous les produits sont affichés !');
        }, 1000);
    });
}

// Search Bar Functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const searchTerm = this.value.trim();
            if (searchTerm) {
                showNotification(`Recherche de "${searchTerm}"...`);
                // Here you would normally redirect to search results
            }
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Sticky Header on Scroll
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        if (currentScroll > lastScroll) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
    }
    
    lastScroll = currentScroll;
});

// Product Card Hover Effect
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Mobile Menu (for responsive)
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar && !document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '☰ Catégories';
            toggle.style.cssText = `
                display: block;
                width: 100%;
                padding: 15px;
                background: var(--primary-color);
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                margin-bottom: 15px;
                cursor: pointer;
            `;
            
            const categoryMenu = sidebar.querySelector('.category-menu');
            sidebar.insertBefore(toggle, categoryMenu);
            
            categoryMenu.style.display = 'none';
            
            toggle.addEventListener('click', () => {
                if (categoryMenu.style.display === 'none') {
                    categoryMenu.style.display = 'flex';
                    toggle.innerHTML = '✕ Fermer';
                } else {
                    categoryMenu.style.display = 'none';
                    toggle.innerHTML = '☰ Catégories';
                }
            });
        }
    }
};

// Run on load and resize
window.addEventListener('load', createMobileMenu);
window.addEventListener('resize', createMobileMenu);

// Console welcome message
console.log('%c🛒 ElectroNeuf.ma', 'color: #0066CC; font-size: 24px; font-weight: bold;');
console.log('%cBienvenue sur notre site! Tous nos produits sont 100% neufs et garantis.', 'color: #666; font-size: 14px;');
