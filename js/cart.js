// use to refresh amounts: localStorage.removeItem("cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");

function displayCart() {
    // clear PREVIOUS cart items 
    cartItems.innerHTML = " ";
    let subtotal = 0;
    cart.forEach(item => {
        
        const itemTotal = item.price * item.quantity;
        
        subtotal += itemTotal;

        const product = document.createElement("div");

        product.innerHTML = `
            
            <h3>${item.name}</h3>
            <p>Price: $${item.price.toFixed(2)}</p>
            <p>Quantity: ${item.quantity}</p>
        
        `;

        cartItems.appendChild(product);

    });

    // tax
    const tax = subtotal * 0.0875;

    //FINAL total
    const total = subtotal + tax;
    subtotalElement.textContent = subtotal.toFixed(2);
    taxElement.textContent = tax.toFixed(2);
    totalElement.textContent = total.toFixed(2);
}

// run displaycart

displayCart();








