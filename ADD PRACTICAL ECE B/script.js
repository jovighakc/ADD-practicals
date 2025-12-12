let cart = [];
let totalAmount = 0;

function addToCart(name, price) {
    cart.push({ name, price });

    updateCart();
}

function updateCart() {
    const list = document.getElementById("cart-items");
    list.innerHTML = "";

    totalAmount = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name}`;
        
        const price = document.createElement("span");
        price.textContent = `$${item.price}`;

        li.appendChild(price);
        list.appendChild(li);

        totalAmount += item.price;
    });

    document.getElementById("total-amount").textContent = totalAmount;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(`Total: $${totalAmount}\nThank you for shopping!`);

    cart = [];
    updateCart();
}
