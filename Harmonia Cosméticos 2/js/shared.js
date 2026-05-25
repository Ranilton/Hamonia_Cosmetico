// ========================================
// VARIÁVEIS GLOBAIS COMPARTILHADAS
// ========================================

let products = [];
let cart = [];

/** Resolve quando `products` foi carregado do JSON (use nas páginas que renderizam o catálogo). */
let productsReady = Promise.resolve();

// ========================================
// CAMINHOS (index na raiz vs páginas em /html/)
// ========================================

function isInsideHtmlFolder() {
    return /\/html\//.test(window.location.pathname);
}

function getProductsJsonUrl() {
    return isInsideHtmlFolder() ? '../data/products.json' : 'data/products.json';
}

function getCartPageUrl() {
    return isInsideHtmlFolder() ? 'cart.html' : 'html/cart.html';
}

/** Páginas .html que ficam na pasta html/ (ex.: product.html → html/product.html a partir da raiz) */
function getHtmlPagePath(filename) {
    return (isInsideHtmlFolder() ? '' : 'html/') + filename;
}

function viewProduct(productId) {
    window.location.href = `${getHtmlPagePath('product.html')}?id=${encodeURIComponent(productId)}`;
}

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    setupSharedEventListeners();
    updateCartCount();
    productsReady = loadProducts();
});

// ========================================
// CARREGAR PRODUTOS DO JSON
// ========================================

async function loadProducts() {
    try {
        const response = await fetch(getProductsJsonUrl());
        const data = await response.json();
        products = data.products;
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

// ========================================
// CARRINHO - ADICIONAR PRODUTO
// ========================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

// ========================================
// CARRINHO - REMOVER PRODUTO
// ========================================

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
}

// ========================================
// CARRINHO - ATUALIZAR QUANTIDADE
// ========================================

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartCount();
    }
}

// ========================================
// PERSISTÊNCIA - CARRINHO
// ========================================

function saveCart() {
    localStorage.setItem('harmonia_cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('harmonia_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

// ========================================
// ATUALIZAR CONTADOR DO CARRINHO
// ========================================

function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = count;
    }
}

// ========================================
// NOTIFICAÇÃO
// ========================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #6b7f63;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// EVENT LISTENERS COMPARTILHADOS
// ========================================

function setupSharedEventListeners() {
    setupMobileMenu();

    // Botão do carrinho
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            window.location.href = getCartPageUrl();
        });
    }

    // Fechar modais ao clicar fora
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('mobileMenu');

    if (!menuToggle || !menu) return;

    const mobileMedia = window.matchMedia('(max-width: 768px)');

    const setMenuState = isOpen => {
        menu.classList.toggle('is-open', isOpen);
        menuToggle.classList.toggle('is-open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        document.body.classList.toggle('menu-open', isOpen && mobileMedia.matches);
    };

    setMenuState(false);

    menuToggle.addEventListener('click', () => {
        if (!mobileMedia.matches) return;
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuState(!isOpen);
    });

    menu.querySelectorAll('a, button').forEach(item => {
        item.addEventListener('click', () => {
            if (mobileMedia.matches) setMenuState(false);
        });
    });

    mobileMedia.addEventListener('change', event => {
        if (!event.matches) {
            setMenuState(false);
        }
    });
}

// ========================================
// ANIMAÇÕES CSS
// ========================================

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
`;
document.head.appendChild(style);
