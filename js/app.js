
let cart = [];

function addCart(name, price) {
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }

    if (found == false) {
        cart.push({name: name, price: price, quantity: 1});
    }

    showCart();
}

function showCart() {
    let html = "";
    let sum = 0;
    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        let money = cart[i].price * cart[i].quantity;
        sum += money;
        count += cart[i].quantity;

        html += "<tr>";
        html += "<td>" + cart[i].name + "</td>";
        html += "<td><button onclick='changeQty(" + i + ",-1)'>-</button> " + cart[i].quantity + " <button onclick='changeQty(" + i + ",1)'>+</button></td>";
        html += "<td>" + money.toLocaleString("vi-VN") + " đ</td>";
        html += "<td><button onclick='removeCart(" + i + ")'>Xóa</button></td>";
        html += "</tr>";
    }

    if (cart.length == 0) {
        html = "<tr><td colspan='4'>Giỏ hàng trống</td></tr>";
    }

    document.querySelector("#cart-list").innerHTML = html;
    document.querySelector("#total").innerHTML = sum.toLocaleString("vi-VN") + " đ";
    document.querySelector("#cart-count").innerHTML = count;
}

function changeQty(index, number) {
    cart[index].quantity += number;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}

function removeCart(index) {
    cart.splice(index, 1);
    showCart();
}

function clearCart() {
    cart = [];
    showCart();
}

document.querySelector("#order-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length == 0) {
        alert("Giỏ hàng đang trống");
    } else {
        alert("Đặt hàng thành công");
        cart = [];
        showCart();
        document.querySelector("#order-form").reset();
    }
});

showCart();
