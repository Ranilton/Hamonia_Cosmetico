// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let products = [];
let cart = [];
let currentProductId = null;

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
    renderBestsellers();
    renderCatalog();
    setupEventListeners();
});

// ========================================
// CARREGAR PRODUTOS DO JSON
// ========================================

async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        products = data.products;
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

// ========================================
// RENDERIZAR MAIS VENDIDOS
// ========================================

function renderBestsellers() {
    const bestsellers = products.filter(p => p.bestseller).slice(0, 4);
    const grid = document.getElementById('bestsellersGrid');
    grid.innerHTML = bestsellers.map(product => createProductCard(product)).join('');
}

// ========================================
// RENDERIZAR CATÁLOGO
// ========================================

function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// ========================================
// CRIAR CARD DO PRODUTO
// ========================================

function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    const badgeHTML = product.bestseller ? '<span class="product-badge">Bestseller</span>' : '';
    const lineClass = product.line === 'tradicional' ? 'Tradicional' : 'Natural & Orgânico';

    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-body">
                ${badgeHTML}
                <span class="product-line">${lineClass}</span>
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>(${product.reviews} avaliações)</span>
                </div>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-add" onclick="addToCart('${product.id}')">Adicionar</button>
                    <button class="btn-view" onclick="viewProduct('${product.id}')">Ver</button>
                </div>
            </div>
        </div>
    `;
}

// ========================================
// FILTRAR PRODUTOS
// ========================================

function filterProducts(line) {
    const filtered = products.filter(p => p.line === line);
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = filtered.map(product => createProductCard(product)).join('');

    // Scroll para a seção de catálogo
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// APLICAR FILTROS
// ========================================

function applyFilters() {
    const line = document.querySelector('input[name="line"]:checked').value;
    const category = document.querySelector('input[name="category"]:checked').value;

    let filtered = products;

    if (line !== 'all') {
        filtered = filtered.filter(p => p.line === line);
    }

    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = filtered.map(product => createProductCard(product)).join('');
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
    renderCart();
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
        renderCart();
    }
}

// ========================================
// RENDERIZAR CARRINHO
// ========================================

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Seu carrinho está vazio</p></div>';
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>R$ ${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-price">
                <p>R$ ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remover</button>
        </div>
    `).join('');

    updateCartSummary();
}

// ========================================
// ATUALIZAR RESUMO DO CARRINHO
// ========================================

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
}

// ========================================
// ABRIR/FECHAR CARRINHO
// ========================================

function openCart() {
    renderCart();
    document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

// ========================================
// VISUALIZAR PRODUTO
// ========================================

function viewProduct(productId) {
    currentProductId = productId;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productRating').innerHTML = `<span class="stars">${stars}</span>`;
    document.getElementById('productReviews').textContent = `(${product.reviews} avaliações)`;
    document.getElementById('productPrice').textContent = `R$ ${product.price.toFixed(2)}`;
    document.getElementById('usageText').textContent = product.howToUse;

    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = product.mainIngredients.map(ing => `<li>${ing}</li>`).join('');

    const benefitsList = document.getElementById('benefitsList');
    benefitsList.innerHTML = product.benefits.map(ben => `<li>${ben}</li>`).join('');

    document.getElementById('productModal').classList.add('active');
}

// ========================================
// ADICIONAR AO CARRINHO DO MODAL
// ========================================

function addToCartFromModal() {
    if (currentProductId) {
        addToCart(currentProductId);
        closeProductModal();
    }
}

// ========================================
// FECHAR MODAL DE PRODUTO
// ========================================

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// ========================================
// CHECKOUT
// ========================================

function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Pedido de R$ ${total.toFixed(2)} será processado. Esta é uma demonstração.`);
    cart = [];
    saveCart();
    updateCartCount();
    closeCart();
    renderCart();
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
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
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
        background-color: #849a7c;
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
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Botão do carrinho
    document.getElementById('cartBtn').addEventListener('click', openCart);

    // Fechar modais ao clicar fora
    document.getElementById('cartModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('cartModal')) {
            closeCart();
        }
    });

    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('productModal')) {
            closeProductModal();
        }
    });

    // Formulário de contato
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado por entrar em contato! Responderemos em breve.');
        e.target.reset();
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
