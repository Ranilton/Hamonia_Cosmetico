// ========================================
// PÁGINA CATÁLOGO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('line')) {
        const lineInput = document.querySelector(`input[name="line"][value="${params.get('line')}"]`);
        if (lineInput) lineInput.checked = true;
    }
    if (params.has('category')) {
        const catInput = document.querySelector(`input[name="category"][value="${params.get('category')}"]`);
        if (catInput) catInput.checked = true;
    }
    initCatalogSectionToggle();
    initFiltersToggle();
    productsReady.then(() => renderCatalog());
});

function initCatalogSectionToggle() {
    const toggleButton = document.getElementById('catalogSectionToggle');
    const content = document.getElementById('catalogContent');
    const toggleLabel = toggleButton ? toggleButton.querySelector('span') : null;

    if (!toggleButton || !content) {
        return;
    }

    const mobileMedia = window.matchMedia('(max-width: 768px)');

    const syncState = isMobile => {
        const isOpen = !isMobile;
        content.classList.toggle('is-open', isOpen);
        toggleButton.setAttribute('aria-expanded', String(isOpen));
        if (toggleLabel) {
            toggleLabel.textContent = isOpen ? 'Esconder catálogo' : 'Mostrar catálogo';
        }
    };

    syncState(mobileMedia.matches);

    toggleButton.addEventListener('click', () => {
        if (!mobileMedia.matches) {
            return;
        }

        const isOpen = toggleButton.getAttribute('aria-expanded') === 'true';
        const nextState = !isOpen;
        content.classList.toggle('is-open', nextState);
        toggleButton.setAttribute('aria-expanded', String(nextState));
        if (toggleLabel) {
            toggleLabel.textContent = nextState ? 'Esconder catálogo' : 'Mostrar catálogo';
        }
    });

    mobileMedia.addEventListener('change', event => {
        syncState(event.matches);
    });
}

function initFiltersToggle() {
    const toggleButton = document.getElementById('filtersToggle');
    const filters = document.getElementById('catalogFilters');

    if (!toggleButton || !filters) {
        return;
    }

    const mobileMedia = window.matchMedia('(max-width: 968px)');

    const syncFiltersState = isMobile => {
        const isOpen = !isMobile;
        filters.classList.toggle('is-open', isOpen);
        toggleButton.setAttribute('aria-expanded', String(isOpen));
    };

    syncFiltersState(mobileMedia.matches);

    toggleButton.addEventListener('click', () => {
        if (!mobileMedia.matches) {
            return;
        }

        const isOpen = toggleButton.getAttribute('aria-expanded') === 'true';
        filters.classList.toggle('is-open', !isOpen);
        toggleButton.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMedia.addEventListener('change', event => {
        syncFiltersState(event.matches);
    });
}

// ========================================
// RENDERIZAR CATÁLOGO
// ========================================

function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = products.map(product => createProductCard(product)).join('');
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
