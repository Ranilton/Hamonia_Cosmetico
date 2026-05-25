// ========================================
// PÁGINA HOME
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    productsReady.then(() => renderBestsellers());
});

// ========================================
// RENDERIZAR MAIS VENDIDOS
// ========================================

function renderBestsellers() {
    const bestsellers = products.filter(p => p.bestseller).slice(0, 4);
    const grid = document.getElementById('bestsellersGrid');
    grid.innerHTML = bestsellers.map(product => createProductCard(product)).join('');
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

