let cart = [];

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }
    updateCart();
}

function removeFromCart(name) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity -= 1;
        if (existingItem.quantity <= 0) {
            cart = cart.filter(item => item.name !== name);
        }
    }
    updateCart();
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-text">Sepetiniz henüz boş.</p>';
        cartCount.innerText = '0';
        cartTotal.innerText = '₺0.00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;
    let totalCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        totalCount += item.quantity;

        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <span>${item.name} <strong>x${item.quantity}</strong></span>
            <span>₺${(item.price * item.quantity)}.00</span>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartCount.innerText = totalCount;
    cartTotal.innerText = `₺${total}.00`;
}

// Mobil cihazlarda veya dar ekranlarda sepeti açıp kapatmak için opsiyonel fonksiyon
function toggleCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    if(sidebar.style.display === 'none' || sidebar.style.display === '') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}