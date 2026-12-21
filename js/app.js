
const products = {
    laptop: {
        id: "laptop",
        name: "Laptop Pro 14",
        price: 16990000,
        image: "assets/images/item-01.jpg"
    },

    phone: {
        id: "phone",
        name: "Smartphone Pro",
        price: 21990000,
        image: "assets/images/item-02.jpg"
    },

    headphones: {
        id: "headphones",
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "assets/images/item-03.jpg"
    }
};

let cart = [];

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

function addToCart(id) {
    const product = products[id];

    if (!product) return;

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
    alert("Đã thêm sản phẩm vào giỏ hàng!");
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <tr>
                <td colspan="5" class="empty-cart">
                    Giỏ hàng đang trống
                </td>
            </tr>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            return `
                <tr>
                    <td>
                        <div class="cart-product">
                            <img src="${item.image}" width="35" alt="">
                            <span>${item.name}</span>
                        </div>
                    </td>

                    <td>${formatMoney(item.price)}</td>

                    <td>
                        <div class="quantity-control">
                            <button onclick="changeQuantity('${item.id}', -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity('${item.id}', 1)">+</button>
                        </div>
                    </td>

                    <td class="line-total">
                        ${formatMoney(subtotal)}
                    </td>

                    <td>
                        <button
                            class="remove-button"
                            onclick="removeFromCart('${item.id}')">
                            Xóa
                        </button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    if (cart.length === 0) {
        count = 0;
        total = 0;
    }

    cartCount.textContent = count;
    cartTotal.textContent = formatMoney(total);
}

function changeQuantity(id, amount) {
    const product = cart.find(item => item.id === id);

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    renderCart();
}

function clearCart() {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?");

    if (confirmDelete) {
        cart = [];
        renderCart();
    }
}

document.getElementById("checkoutForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Vui lòng thêm sản phẩm vào giỏ hàng!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    if (!name || !email || !phone) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    alert(
        "ĐẶT HÀNG THÀNH CÔNG!\n\n" +
        "Khách hàng: " + name + "\n" +
        "Email: " + email + "\n" +
        "Số điện thoại: " + phone + "\n" +
        "Tổng tiền: " + formatMoney(total)
    );

    cart = [];

    renderCart();

    this.reset();
});

renderCart();

