document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const productForm = document.getElementById('productForm');
    const productsTableBody = document.getElementById('productsTableBody');
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productPriceInput = document.getElementById('productPrice');
    const productImageInput = document.getElementById('productImage');
    const productCategoryInput = document.getElementById('productCategory');
    const productSizesInput = document.getElementById('productSizes'); // Nuevo campo de tallas
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    // Referencias para la gestión de pedidos
    const ordersList = document.getElementById('ordersList');
    const noOrdersMessage = document.getElementById('noOrdersMessage');
    const clearOrdersBtn = document.getElementById('clearOrdersBtn');

    // ===================================
    //  FUNCIONALIDAD DE GESTIÓN DE PRODUCTOS
    // ===================================

    // Cargar productos al iniciar
    loadProducts();

    // Manejar el envío del formulario
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveProduct();
    });

    // Manejar el botón de cancelar edición
    cancelEditBtn.addEventListener('click', () => {
        resetForm();
    });

    // Función para cargar productos desde LocalStorage
    function loadProducts() {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        productsTableBody.innerHTML = '';
        products.forEach(product => addProductToTable(product));
    }

    // Función para agregar un producto a la tabla
    function addProductToTable(product) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.category}</td>
            <td class="actions">
                <button class="btn btn-primary btn-sm edit-btn" data-id="${product.id}">Editar</button>
                <button class="btn btn-danger btn-sm delete-btn" data-id="${product.id}">Eliminar</button>
            </td>
        `;
        productsTableBody.appendChild(row);
    }

    // Función para guardar o actualizar un producto
    function saveProduct() {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        const id = productIdInput.value ? parseInt(productIdInput.value) : Date.now();
        const name = productNameInput.value;
        const price = parseFloat(productPriceInput.value);
        const image = productImageInput.value;
        const category = productCategoryInput.value;
        const sizes = productSizesInput.value.split(',').map(s => s.trim()).filter(s => s); // Guardar tallas como un array

        // Validar si el producto ya existe (para edición)
        const productIndex = products.findIndex(p => p.id === id);

        if (productIndex !== -1) {
            // Actualizar producto
            products[productIndex] = { id, name, price, image, category, sizes };
        } else {
            // Agregar nuevo producto
            const newProduct = { id, name, price, image, category, sizes };
            products.push(newProduct);
        }

        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
        resetForm();
    }

    // Delegación de eventos para los botones de editar y eliminar
    productsTableBody.addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('delete-btn')) {
            const id = parseInt(target.dataset.id);
            deleteProduct(id);
        } else if (target.classList.contains('edit-btn')) {
            const id = parseInt(target.dataset.id);
            editProduct(id);
        }
    });

    // Función para eliminar un producto
    function deleteProduct(id) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(product => product.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
    }

    // Función para editar un producto
    function editProduct(id) {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        const product = products.find(p => p.id === id);

        if (product) {
            productIdInput.value = product.id;
            productNameInput.value = product.name;
            productPriceInput.value = product.price;
            productImageInput.value = product.image;
            productCategoryInput.value = product.category;
            productSizesInput.value = product.sizes.join(', '); // Cargar tallas separadas por coma
            cancelEditBtn.style.display = 'inline-block';
        }
    }

    // Función para limpiar el formulario
    function resetForm() {
        productForm.reset();
        productIdInput.value = '';
        cancelEditBtn.style.display = 'none';
    }


    // ===================================
    //  FUNCIONALIDAD DE GESTIÓN DE PEDIDOS
    // ===================================

    // Cargar pedidos al iniciar
    loadOrders();

    // Manejar el botón de limpiar pedidos
    clearOrdersBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas eliminar todos los pedidos?')) {
            localStorage.removeItem('orders');
            loadOrders();
        }
    });

    // Función para cargar los pedidos
    function loadOrders() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        ordersList.innerHTML = '';
        
        if (orders.length === 0) {
            noOrdersMessage.style.display = 'block';
            clearOrdersBtn.style.display = 'none';
        } else {
            noOrdersMessage.style.display = 'none';
            clearOrdersBtn.style.display = 'block';
            orders.forEach(order => addOrderToPage(order));
        }
    }

    // Función para mostrar un pedido en la página
    function addOrderToPage(order) {
        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card');
        orderCard.innerHTML = `
            <h4>Pedido #${order.id}</h4>
            <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
            <p><strong>Fecha:</strong> ${new Date(order.date).toLocaleString()}</p>
            <ul>
                ${order.items.map(item => `
                    <li>
                        ${item.name} - $${item.price.toFixed(2)} x ${item.quantity} 
                        ${item.size ? `(Talla: ${item.size})` : ''}
                    </li>
                `).join('')}
            </ul>
        `;
        ordersList.appendChild(orderCard);
    }
});