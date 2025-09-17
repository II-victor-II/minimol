document.addEventListener('DOMContentLoaded', () => {
    // Definición de productos con su stock e imagen.
    let products = [
        { id: 1, name: 'Laptop', price: 1200.00, stock: 5, image: 'imagen/producto1.webp' },
        { id: 2, name: 'Mouse', price: 25.50, stock: 10, image: 'imagen/producto2.webp' },
        { id: 3, name: 'Teclado', price: 75.00, stock: 3, image: 'imagen/producto3.webp' },
        { id: 4, name: 'Queso', price: 15.00, stock: 7, image: 'imagen/producto4.webp' },
        { id: 5, name: 'Monitor Curvo', price: 350.00, stock: 4, image: 'imagen/producto5.webp' },
        { id: 6, name: 'Auriculares Inalámbricos', price: 99.99, stock: 12, image: 'imagen/producto6.webp' },
        { id: 7, name: 'Altavoces Bluetooth', price: 55.00, stock: 8, image: 'imagen/producto7.webp' },
        { id: 8, name: 'Cámara Web HD', price: 65.00, stock: 6, image: 'imagen/producto8.webp' },
        { id: 9, name: 'Impresora Multifunción', price: 180.00, stock: 2, image: 'imagen/producto9.webp' },
        { id: 10, name: 'Disco Duro Externo 1TB', price: 70.00, stock: 15, image: 'imagen/producto10.webp' },
        { id: 11, name: 'Silla Gamer', price: 250.00, stock: 1, image: 'imagen/producto11.webp' },
        { id: 12, name: 'Micrófono USB', price: 45.00, stock: 9, image: 'imagen/producto12.webp' },
        { id: 13, name: 'Cafetera Eléctrica', price: 85.50, stock: 5, image: 'imagen/producto13.webp' },
        { id: 14, name: 'Televisor 55 Pulgadas', price: 799.00, stock: 3, image: 'imagen/producto14.webp' }
    ];

    let cart = [];

    // Referencias a elementos del DOM.
    const modeSelectionSection = document.getElementById('mode-selection');
    const productsSection = document.getElementById('products-section');
    const adminSection = document.getElementById('admin-section');
    const modeUserBtn = document.getElementById('mode-user');
    const modeAdminBtn = document.getElementById('mode-admin');
    const modeBackBtn = document.getElementById('mode-back');
    const productListDiv = document.getElementById('product-list');
    const cartListDiv = document.getElementById('cart-list');
    const cartTotalSpan = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const adminForm = document.getElementById('admin-form');
    const adminProductTableBody = document.querySelector('#admin-product-list tbody');

    // Funciones de visualización.
    const showSection = (section) => {
        modeSelectionSection.style.display = 'none';
        productsSection.style.display = 'none';
        adminSection.style.display = 'none';
        section.style.display = 'block';
        modeUserBtn.style.display = 'none';
        modeAdminBtn.style.display = 'none';
        modeBackBtn.style.display = 'block';
    };

    const goBackToSelection = () => {
        modeSelectionSection.style.display = 'block';
        productsSection.style.display = 'none';
        adminSection.style.display = 'none';
        modeUserBtn.style.display = 'block';
        modeAdminBtn.style.display = 'block';
        modeBackBtn.style.display = 'none';
    };

    // --- Lógica del modo Usuario (sección de productos) ---
    const renderProducts = () => {
        productListDiv.innerHTML = '';
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product-item');
            if (product.stock <= 0) {
                productDiv.classList.add('out-of-stock');
            }
            const stockStatus = product.stock > 0 ? '<span class="stock-status in-stock">En stock</span>' : '<span class="stock-status out-of-stock">Agotado</span>';
            
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <div class="price-info">$${product.price.toFixed(2)}</div>
                    ${stockStatus}
                </div>
                <button data-id="${product.id}" class="add-to-cart-btn" ${product.stock <= 0 ? 'disabled' : ''}>
                    ${product.stock <= 0 ? 'Agotado' : 'Agregar al Carrito'}
                </button>
            `;
            productListDiv.appendChild(productDiv);
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const productToAdd = products.find(p => p.id === productId);
                if (productToAdd && productToAdd.stock > 0) {
                    cart.push(productToAdd);
                    renderCart();
                }
            });
        });
    };

    const renderCart = () => {
        cartListDiv.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <span>${item.name} - $${item.price.toFixed(2)}</span>
                <button class="remove-from-cart-btn" data-index="${index}">Quitar</button>
            `;
            cartListDiv.appendChild(itemDiv);
            total += item.price;
        });
        cartTotalSpan.textContent = total.toFixed(2);

        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemIndex = parseInt(e.target.dataset.index);
                cart.splice(itemIndex, 1);
                renderCart();
            });
        });
    };

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('El carrito está vacío.');
            return;
        }

        alert('¡Compra realizada con éxito! Total: $' + cartTotalSpan.textContent);
        
        cart.forEach(cartItem => {
            const productInStock = products.find(p => p.id === cartItem.id);
            if (productInStock) {
                productInStock.stock--;
            }
        });

        cart = [];
        renderCart();
        renderProducts();
        renderAdminProducts();
    });

    // --- Lógica del modo Administrador (gestión de productos) ---
    const renderAdminProducts = () => {
        adminProductTableBody.innerHTML = '';
        products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><img src="${product.image}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="edit-btn" data-id="${product.id}">Editar</button>
                    <button class="delete-btn" data-id="${product.id}">Eliminar</button>
                </td>
            `;
            adminProductTableBody.appendChild(row);
        });

        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const productToEdit = products.find(p => p.id === productId);
                if (productToEdit) {
                    document.getElementById('product-id').value = productToEdit.id;
                    document.getElementById('product-name').value = productToEdit.name;
                    document.getElementById('product-price').value = productToEdit.price;
                    document.getElementById('product-stock').value = productToEdit.stock;
                    document.getElementById('add-edit-btn').textContent = 'Guardar Cambios';
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                products = products.filter(p => p.id !== productId);
                renderAdminProducts();
                renderProducts();
            });
        });
    };

    adminForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('product-id').value;
        const name = document.getElementById('product-name').value;
        const price = parseFloat(document.getElementById('product-price').value);
        const stock = parseInt(document.getElementById('product-stock').value);

        if (id) {
            const productIndex = products.findIndex(p => p.id === parseInt(id));
            if (productIndex !== -1) {
                const image = products[productIndex].image;
                products[productIndex] = { id: parseInt(id), name, price, stock, image };
            }
        } else {
            const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
            products.push({ id: newId, name, price, stock, image: `imagen/producto${newId}.webp` });
        }

        adminForm.reset();
        document.getElementById('product-id').value = '';
        document.getElementById('add-edit-btn').textContent = 'Agregar Producto';
        renderAdminProducts();
        renderProducts();
    });

    // --- Control de modos y navegación ---
    modeUserBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(productsSection);
        renderProducts();
        renderCart();
    });

    modeAdminBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(adminSection);
        renderAdminProducts();
    });
    
    modeBackBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goBackToSelection();
    });

    // Estado inicial de la página.
    goBackToSelection();
});