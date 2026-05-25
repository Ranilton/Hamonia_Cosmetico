// ========================================
// PÁGINA DETALHES DO PRODUTO
// ========================================

let currentProductId = null;

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    productsReady.then(() => {
        if (!productId) return;
        currentProductId = productId;
        displayProduct(productId);
        displayRelatedProducts(productId);
    });
});

// ========================================
// EXIBIR PRODUTO
// ========================================

function displayProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        document.querySelector('.container').innerHTML = '<p>Produto não encontrado</p>';
        return;
    }

    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    const lineClass = product.line === 'tradicional' ? 'Tradicional' : 'Natural & Orgânico';

    document.getElementById('productImage').src = product.image;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productCategory').textContent = `${product.category} • ${lineClass}`;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productRating').innerHTML = stars;
    document.getElementById('productReviews').textContent = `(${product.reviews} avaliações)`;
    document.getElementById('productPrice').textContent = `R$ ${product.price.toFixed(2)}`;
    document.getElementById('usageText').textContent = product.howToUse;

    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = product.mainIngredients.map(ing => `
        <li style="padding: 0.5rem 0; color: #666;">
            <span style="color: #6b7f63; margin-right: 0.5rem;">✓</span>${ing}
        </li>
    `).join('');

    const benefitsList = document.getElementById('benefitsList');
    benefitsList.innerHTML = product.benefits.map(ben => `
        <li style="padding: 0.5rem 0; color: #666;">
            <span style="color: #6b7f63; margin-right: 0.5rem;">✓</span>${ben}
        </li>
    `).join('');

    // Botão Adicionar ao Carrinho
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        addToCart(productId);
    });
}

// ========================================
// EXIBIR PRODUTOS RELACIONADOS
// ========================================

function displayRelatedProducts(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Produtos da mesma categoria, excluindo o atual
    const related = products
        .filter(p => p.category === product.category && p.id !== productId)
        .slice(0, 3);

    const grid = document.getElementById('relatedProducts');
    grid.innerHTML = related.map(product => createProductCard(product)).join('');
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

