
let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    cartItems.innerHTML = "";

    let grandTotal = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name} - ₹${item.price}</p>

                <button onclick="changeQuantity(${index}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeItem(${index})">Remove</button>

                <p>Subtotal: ₹${itemTotal}</p>
            </div>
        `;
    });

    total.innerText = "Total: ₹" + grandTotal;
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}



function placeOrder() {

    let name = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    if (cart.length === 0) {
        alert("Please add food to your cart!");
        return;
    }

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all customer details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number!");
        return;
    }

    let grandTotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    let bill = "ORDER CONFIRMED!\n\n";
    bill += "Customer: " + name + "\n";
    bill += "Phone: " + phone + "\n";
    bill += "Address: " + address + "\n\n";
    bill += "ORDER DETAILS:\n";

    cart.forEach(item => {
        bill += item.name + " x " + item.quantity +
                " = ₹" + (item.price * item.quantity) + "\n";
    });

    bill += "\nTotal Amount: ₹" + grandTotal;

    alert(bill);

    cart = [];
    displayCart();

    document.getElementById("customerName").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";
}

function searchFood() {

    let searchValue = document
        .getElementById("searchFood")
        .value.toLowerCase();

    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        let foodName = card.querySelector("h3")
            .innerText.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

function filterFood(category) {

    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        let foodCategory = card.dataset.category;

        if (category === "all" || foodCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

function clearCart() {

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    cart = [];

    displayCart();

    alert("Your cart has been cleared!");
}
function filterFood(category) {

    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        let foodCategory = card.dataset.category;

        if (category === "all" || foodCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}
