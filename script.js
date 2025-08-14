document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const cartCount = document.getElementById('cartCount');
    const cartItemsList = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartBtn = document.getElementById('cartBtn');
    const cartDropdown = document.getElementById('cartDropdown');
    const searchInput = document.getElementById('searchInput');
    const categoryList = document.querySelector('.category-list');
    const checkoutBtn = document.querySelector('.checkout-btn');

    // Cargar productos desde localStorage. Si no hay datos, usa la lista por defecto.
    const products = JSON.parse(localStorage.getItem('products')) || [
        { id: 1, name: 'Uniforme de Fútbol Clásico', price: 25.50, image: 'https://via.placeholder.com/250x200.png?text=Futbol+Kids', category: 'deportes' },
        { id: 2, name: 'Uniforme de Baloncesto Nike', price: 30.00, image: 'https://via.placeholder.com/250x200.png?text=Basketball+Adult', category: 'deportes' },
        { id: 3, name: 'Uniforme de Atletismo Ligero', price: 40.00, image: 'https://via.placeholder.com/250x200.png?text=Atletismo+Adult', category: 'deportes' },
        { id: 4, name: 'Uniforme de Voleibol Femenino', price: 35.00, image: 'https://via.placeholder.com/250x200.png?text=Voleibol+Female', category: 'deportes' },
        { id: 5, name: 'Chándal Deportivo Básico', price: 55.00, image: 'https://via.placeholder.com/250x200.png?text=Chandal+Deportivo', category: 'deportes' },
        { id: 6, name: 'Unifome Preescolar Cuadros', price: 15.75, image: 'https://via.placeholder.com/250x200.png?text=Preescolar+Cuadros', category: 'preescolar' },
        { id: 7, name: 'Bata de Preescolar Rosada', price: 12.00, image: 'https://via.placeholder.com/250x200.png?text=Bata+Preescolar', category: 'preescolar' },
        { id: 8, name: 'Uniforme Preescolar Rayas', price: 16.00, image: 'https://via.placeholder.com/250x200.png?text=Preescolar+Rayas', category: 'preescolar' },
        { id: 9, name: 'Pijama de Preescolar Estrellas', price: 18.50, image: 'https://via.placeholder.com/250x200.png?text=Pijama+Preescolar', category: 'preescolar' },
        { id: 10, name: 'Gomas Deportivas Negras', price: 45.00, image: 'https://via.placeholder.com/250x200.png?text=Gomas+Negras', category: 'gomas' },
        { id: 11, name: 'Gomas Deportivas Blancas', price: 45.00, image: 'https://via.placeholder.com/250x200.png?text=Gomas+Blancas', category: 'gomas' },
        { id: 12, name: 'Gomas para Correr Azules', price: 55.00, image: 'https://via.placeholder.com/250x200.png?text=Gomas+Azules', category: 'gomas' },
        { id: 13, name: 'Impresión DTF Logo Pequeño', price: 8.50, image: 'https://via.placeholder.com/250x200.png?text=DTF+Logo', category: 'dtf' },
        { id: 14, name: 'Impresión DTF Camiseta', price: 15.00, image: 'https://via.placeholder.com/250x200.png?text=DTF+Camiseta', category: 'dtf' },
        { id: 15, name: 'Impresión DTF Grande', price: 20.00, image: 'https://via.placeholder.com/250x200.png?text=DTF+Grande', category: 'dtf' },
        { id: 16, name: 'Medalla Deportiva Personalizada', price: 10.00, image: 'https://via.placeholder.com/250x200.png?text=Medalla', category: 'medallas' },
        { id: 17, name: 'Medalla de Oro', price: 15.00, image: 'https://via.placeholder.com/250x200.png?text=Medalla+Oro', category: 'medallas' },
        { id: 18, name: 'Medalla de Plata', price: 12.00, image: 'https://via.placeholder.com/250x200.png?text=Medalla+Plata', category: 'medallas' },
        { id: 19, name: 'Diploma de Graduación', price: 5.00, image: 'https://via.placeholder.com/250x200.png?text=Diploma', category: 'diplomas' },
        { id: 20, name: 'Diploma de Honor', price: 7.50, image: 'https://via.placeholder.com/250x200.png?text=Diploma+Honor', category: 'diplomas' },
        { id: 21, name: 'Diploma de Participación', price: 4.00, image: 'https://via.placeholder.com/250x200.png?text=Diploma+Participacion', category: 'diplomas' },
        { id: 22, name: 'Cartel Publicitario 1m x 1m', price: 25.00, image: 'https://via.placeholder.com/250x200.png?text=Cartel', category: 'carteles' },
        { id: 23, name: 'Cartel A3', price: 10.00, image: 'https://via.placeholder.com/250x200.png?text=Cartel+A3', category: 'carteles' },
        { id: 24, name: 'Cartel de Oferta', price: 15.00, image: 'https://via.placeholder.com/250x200.png?text=Cartel+Oferta', category: 'carteles' },
        { id: 25, name: 'Uniforme de Médico Clásico', price: 60.00, image: 'https://via.placeholder.com/250x200.png?text=Medico+Azul', category: 'medicos' },
        { id: 26, name: 'Uniforme de Enfermera', price: 55.00, image: 'https://via.placeholder.com/250x200.png?text=Enfermera', category: 'medicos' },
        { id: 27, name: 'Bata de Laboratorio', price: 45.00, image: 'https://via.placeholder.com/250x200.png?text=Bata+Lab', category: 'medicos' },
        { id: 28, name: 'Uniforme de Fútbol Niños', price: 20.00, image: 'https://via.placeholder.com/250x200.png?text=Futbol+Nino', category: 'ninos' },
        { id: 29, name: 'Pijama de Preescolar Estrellas', price: 18.50, image: 'https://via.placeholder.com/250x200.png?text=Pijama+Preescolar', category: 'ninos' },
        { id: 30, name: 'Uniforme de Béisbol Profesional', price: 65.00, image: 'https://via.placeholder.com/250x200.png?text=Beisbol+Pro', category: 'adultos' },
    ];
    
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

    function saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(cart));
        updateCartDisplay();
    }

    function updateCartDisplay() {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItemsList.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            li.innerHTML = `
                <span>${item.name} (${item.quantity})</span>
                <span>$${itemTotal.toFixed(2)}
                    <button class="remove-item-btn" data-id="${item.id}">✖</button>
                </span>
            `;
            cartItemsList.appendChild(li);
        });
        cartTotal.textContent = total.toFixed(2);
        cartDropdown.style.display = cart.length > 0 ? 'block' : 'none';
    }

    function renderProducts(filteredProducts = products) {
        productGrid.innerHTML = '';
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p class="no-products">No se encontraron productos.</p>';
            return;
        }
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${product.id}">Agregar al Carrito</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    function addToCart(productId) {
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            const existingItem = cart.find(item => item.id === product.id);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            saveCart();
            alert(`${product.name} ha sido agregado al carrito.`);
        }
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== parseInt(productId));
        saveCart();
    }

    cartBtn.addEventListener('click', () => {
        cartDropdown.classList.toggle('show');
    });

    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            addToCart(e.target.dataset.id);
        }
    });

    cartItemsList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-item-btn')) {
            removeFromCart(e.target.dataset.id);
        }
    });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
        renderProducts(filtered);
    });

    categoryList.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            e.preventDefault();
            const category = e.target.dataset.category;
            const filtered = products.filter(p => p.category === category);
            renderProducts(filtered);
        }
    });
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            const allCarts = JSON.parse(localStorage.getItem('allCarts')) || [];
            const newOrder = {
                id: Date.now(),
                items: cart,
                total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2),
                date: new Date().toLocaleString()
            };
            allCarts.push(newOrder);
            localStorage.setItem('allCarts', JSON.stringify(allCarts));

            cart = [];
            saveCart();
            alert('¡Compra finalizada! Tu pedido ha sido procesado.');
        } else {
            alert('El carrito está vacío.');
        }
    });

    renderProducts();
    updateCartDisplay();
});