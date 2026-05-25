// ========================================
// PÁGINA CARRINHO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

// ========================================
// RENDERIZAR CARRINHO
// ========================================

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">Seu carrinho está vazio</p>
                <a href="catalog.html" class="btn btn-primary">Explorar Catálogo</a>
            </div>
        `;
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
    renderCart();
}
