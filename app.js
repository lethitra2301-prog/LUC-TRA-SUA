
// ================================
// LUC TRA SUA - APP JAVASCRIPT
// ================================

// DANH SACH SAN PHAM
const products = [
    {
        id: 1,
        name: "Trà sữa truyền thống",
        price: 25000,
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600"
    },
    {
        id: 2,
        name: "Trà sữa matcha",
        price: 30000,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600"
    },
    {
        id: 3,
        name: "Trà sữa trân châu",
        price: 30000,
        image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600"
    },
    {
        id: 4,
        name: "Trà đào cam sả",
        price: 28000,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600"
    },
    {
        id: 5,
        name: "Trà ô long sữa",
        price: 32000,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600"
    },
    {
        id: 6,
        name: "Trà sữa socola",
        price: 30000,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    }
];

// GIO HANG
let cart = [];

// DINH DANG TIEN
function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

// HIEN THI SAN PHAM
function displayProducts() {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${formatMoney(product.price)}</p>

            <button onclick="addToCart(${product.id})">
                Thêm vào giỏ
            </button>
        </div>
    `).join("");
}

// THEM SAN PHAM VAO GIO
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();

    alert("Đã thêm " + product.name + " vào giỏ hàng!");
}

// HIEN THI GIO HANG
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;
    let quantity = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        quantity += item.quantity;
    });

    if (cartCount) {
        cartCount.textContent = quantity;
    }

    if (cartTotal) {
        cartTotal.textContent = formatMoney(total);
    }

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = "Chưa có sản phẩm nào.";
            return;
        }

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>
                        ${formatMoney(item.price)}
                        × ${item.quantity}
                    </p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>
                </div>
            </div>
        `).join("");
    }
}

// TANG GIAM SO LUONG
function changeQuantity(productId, amount) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    displayCart();
}

// CUON DEN GIO HANG
function showCart() {
    document.getElementById("cart-section")
        ?.scrollIntoView({ behavior: "smooth" });
}

// BAT DAU DAT HANG
function openCheckout() {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống. Hãy chọn món trước nhé!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const orderDetails = cart.map(item =>
        `${item.name} x ${item.quantity}`
    ).join("\n");

    const customerName = prompt("Nhập tên người đặt hàng:");

    if (!customerName || !customerName.trim()) {
        alert("Bạn chưa nhập tên!");
        return;
    }

    const phone = prompt("Nhập số điện thoại:");

    if (!phone || !phone.trim()) {
        alert("Bạn chưa nhập số điện thoại!");
        return;
    }

    const service = prompt(
        "Chọn hình thức nhận hàng:\n1. Giao hàng\n2. Nhận tại quán"
    );

    if (service !== "1" && service !== "2") {
        alert("Bạn vui lòng chọn 1 hoặc 2!");
        return;
    }

    let address = "";

    if (service === "1") {
        address = prompt("Nhập địa chỉ giao hàng:");

        if (!address || !address.trim()) {
            alert("Bạn chưa nhập địa chỉ!");
            return;
        }
    }

    const message =
        "LUC TRA SUA - DON HANG MOI\n\n" +
        "Khach hang: " + customerName + "\n" +
        "So dien thoai: " + phone + "\n" +
        "Hinh thuc: " +
        (service === "1" ? "Giao hang" : "Nhan tai quan") +
        "\n" +
        "Dia chi: " + address + "\n\n" +
        "San pham:\n" + orderDetails +
        "\n\nTong tien: " + formatMoney(total);

    alert(
        "Bạn đã tạo nội dung đơn hàng!\n\n" +
        "Vui lòng liên hệ quán qua số 0846344189 để xác nhận đơn.\n\n" +
        message
    );

    cart = [];
    displayCart();
}

// KHOI DONG WEBSITE
document.addEventListener("DOMContentLoaded", function () {
    displayProducts();
    displayCart();
});
