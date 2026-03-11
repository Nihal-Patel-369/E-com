const products = [
    {
        id: 1,
        name: 'USB-C Cable',
        price: 12.99,
        category: 'Accessories',
        image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTcnNeTnRZsVDLv_OHGN20HKbde_5JcUKPJGEFBSBV5aXuDg-s8s_tDRaJ29hrldMAe3nLoxS0WAYk3vGed4RvESu54oadMpmmpSbi6FJrhU3rbynJbc7CIv-I',
        description: 'Durable 2-meter USB-C charging cable with fast charging support up to 100W. Compatible with all modern devices including phones, tablets, and laptops. Reinforced connectors for long-lasting durability.',
        rating: 4.3,
        reviews: 512,
        stock: 50
    },
    {
        id: 2,
        name: 'Phone Stand',
        price: 19.99,
        category: 'Accessories',
        image: 'https://images.dailyobjects.com/marche/feature-banner/mount-adjustable-phone-stand-1.jpg?tr=cm-pad_crop,v-3',
        description: 'Adjustable aluminum phone stand compatible with all phone sizes. Perfect for video calls, streaming content, and hands-free viewing. Non-slip base keeps your device secure and stable.',
        rating: 4.7,
        reviews: 128,
        stock: 30
    },
    {
        id: 3,
        name: 'Screen Protector',
        price: 8.99,
        category: 'Accessories',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTcI9tvCo-uWIzuJftvXIu2lJoHf63TMQJew&s',
        description: 'Tempered glass screen protector with 9H hardness rating for maximum protection. Easy installation with bubble-free adhesive. Protects your device display from scratches and drops.',
        rating: 4.2,
        reviews: 678,
        stock: 100
    },
    {
        id: 4,
        name: 'Webcam',
        price: 59.99,
        category: 'Electronics',
        image: 'https://m.media-amazon.com/images/I/71Lcx3Y2HdL.jpg',
        description: '1080p HD webcam with built-in stereo microphone. Auto-focus technology delivers crystal-clear video for calls and streaming. Universal mounting bracket works with most monitors.',
        rating: 4.5,
        reviews: 321,
        stock: 18
    },
    {
        id: 5,
        name: 'Keyboard',
        price: 89.99,
        category: 'Electronics',
        image: 'https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-vibrant-rgb-keyboard-design-png-image_14699987.png',
        description: 'Mechanical keyboard with RGB backlight and customizable keys. Per-key programmable with 75% compact design. Perfect for gaming and professional work with excellent key response.',
        rating: 4.6,
        reviews: 234,
        stock: 12
    },
    {
        id: 6,
        name: 'Cable Organizer',
        price: 9.99,
        category: 'Accessories',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2BTlgsPVq55x1iimpZ6OHM1dC9yl0Wll5LA&s',
        description: 'Premium silicone cable organizer for keeping wires tidy and organized. Reusable clips fit cables of various sizes. Perfect for desk organization and cable management systems.',
        rating: 4.3,
        reviews: 89,
        stock: 60
    },
    {
        id: 7,
        name: 'External SSD',
        price: 129.99,
        category: 'Electronics',
        image: 'https://m.media-amazon.com/images/I/71SekTQJqRL._AC_UF1000,1000_QL80_.jpg',
        description: '1TB external SSD with blazing fast transfer speeds up to 550MB/s. Compact, portable design perfect for professionals and creatives. Includes AES-256 encryption for secure data protection.',
        rating: 4.8,
        reviews: 198,
        stock: 10
    }
];

const cart = {
    load: function() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    },

    save: function(items) {
        localStorage.setItem('cart', JSON.stringify(items));
    },

    add: function(productId, quantity = 1) {
        const items = this.load();
        const existingItem = items.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            const product = products.find(p => p.id === productId);
            items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.save(items);
        this.updateCartCount();
        return true;
    },

    remove: function(productId) {
        let items = this.load();
        items = items.filter(item => item.id !== productId);
        this.save(items);
        this.updateCartCount();
    },

    update: function(productId, quantity) {
        const items = this.load();
        const item = items.find(item => item.id === productId);

        if (item) {
            if (quantity <= 0) {
                this.remove(productId);
            } else {
                item.quantity = quantity;
                this.save(items);
                this.updateCartCount();
            }
        }
    },

    getTotal: function() {
        const items = this.load();
        return items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    updateCartCount: function() {
        const items = this.load();
        const count = items.reduce((total, item) => total + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('#cartCount');
        cartCountElements.forEach(el => el.textContent = count);
    }
};

document.addEventListener('DOMContentLoaded', function() {
    cart.updateCartCount();

    const path = window.location.pathname;

    if (path.includes('product.html')) {
        initProductPage();
    } else if (path.includes('cart.html')) {
        initCartPage();
    } else {
        initIndexPage();
    }
});

function initIndexPage() {
    const sortSelect = document.getElementById('sortSelect');
    const priceRange = document.getElementById('priceRange');
    const resetBtn = document.getElementById('resetBtn');

    if (sortSelect) {
        sortSelect.addEventListener('change', renderProducts);
    }

    if (priceRange) {
        priceRange.addEventListener('input', function() {
            document.getElementById('priceValue').textContent = '$' + this.value;
            renderProducts();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            sortSelect.value = 'featured';
            priceRange.value = 1000;
            document.getElementById('priceValue').textContent = '$1000';
            renderProducts();
        });
    }

    renderProducts();
}

function renderProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    const maxPrice = parseFloat(document.getElementById('priceRange').value);
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');

    let filtered = products.filter(p => p.price <= maxPrice);

    switch(sortValue) {
        case 'newest':
            filtered = filtered.reverse();
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filtered.sort((a, b) => b.name.localeCompare(a.name));
            break;
    }

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    grid.innerHTML = filtered.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.style.display='none'">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">★★★★☆  (${product.reviews})</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-small" onclick="addToCart(${product.id}); event.stopPropagation();">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

function addToCart(productId) {
    cart.add(productId, 1);
    showToast('Product added to cart!');
}

function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    if (!productId) {
        window.location.href = 'index.html';
        return;
    }

    const product = products.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'index.html';
        return;
    }

    renderProductDetails(product);
    renderRelatedProducts(product.id);
}

function renderProductDetails(product) {
    const container = document.getElementById('productDetails');
    const nameEl = document.getElementById('productName');

    nameEl.textContent = product.name;

    const stockClass = product.stock > 0 ? 'in-stock' : 'out-of-stock';
    const stockText = product.stock > 0 ? `${product.stock} in stock` : 'Out of stock';

    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-details-image" onerror="this.style.display='none'">
        <div class="product-details-content">
            <h2>${product.name}</h2>
            <div class="product-category">${product.category}</div>
            <div class="product-rating">★★★★☆  ${product.reviews} reviews</div>
            <p>${product.description}</p>
            <div class="details-price">$${product.price.toFixed(2)}</div>
            <div class="stock-status ${stockClass}">${stockText}</div>
            <div class="quantity-selector">
                <label for="quantityInput">Quantity:</label>
                <input type="number" id="quantityInput" min="1" max="${product.stock}" value="1">
            </div>
            <div class="product-buttons">
                <button class="btn btn-primary" onclick="addProductToCart(${product.id})">
                    Add to Cart
                </button>
                <button class="btn btn-secondary" onclick="buyNow(${product.id})">
                    Buy Now
                </button>
            </div>
        </div>
    `;
}

function renderRelatedProducts(currentProductId) {
    const container = document.getElementById('relatedProducts');
    const related = products.filter(p => p.id !== currentProductId).slice(0, 4);

    container.innerHTML = related.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.style.display='none'">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">★★★★☆  (${product.reviews})</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-small" onclick="addToCart(${product.id}); event.stopPropagation();">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addProductToCart(productId) {
    const quantity = parseInt(document.getElementById('quantityInput').value);
    cart.add(productId, quantity);
    showToast('Product added to cart!');
}

function buyNow(productId) {
    addProductToCart(productId);
    window.location.href = 'cart.html';
}

function initCartPage() {
    renderCart();

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            alert('Thank you for your purchase! This is a demo checkout.');
            localStorage.removeItem('cart');
            cart.updateCartCount();
            window.location.href = 'index.html';
        });
    }
}

function renderCart() {
    const items = cart.load();
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    const cartItemsEl = document.getElementById('cartItems');

    if (items.length === 0) {
        emptyCart.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }

    emptyCart.style.display = 'none';
    cartContent.style.display = 'grid';

    cartItemsEl.innerHTML = items.map(item => `
        <tr>
            <td>
                <div class="cart-item-name">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.style.display='none'">
                    <div>${item.name}</div>
                </div>
            </td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
                <div class="quantity-control">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <input type="number" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)" min="1">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </td>
        </tr>
    `).join('');

    updateCartSummary();
}

function updateQuantity(productId, quantity) {
    const qty = parseInt(quantity);
    if (qty > 0) {
        cart.update(productId, qty);
        renderCart();
    }
}

function removeFromCart(productId) {
    cart.remove(productId);
    renderCart();
}

function updateCartSummary() {
    const items = cart.load();
    const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('shipping').textContent = '$' + shipping.toFixed(2);
    document.getElementById('tax').textContent = '$' + tax.toFixed(2);
    document.getElementById('total').textContent = '$' + total.toFixed(2);
}

function showToast(message) {
    const toast = document.getElementById('successToast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
}
