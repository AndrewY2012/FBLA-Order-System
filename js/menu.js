
const addButtons = document.querySelectorAll('.add-button');

console.log(addButtons);

addButtons.forEach(button => {
    button.addEventListener("click", function() {

        const id = button.dataset.id; // product info
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
         
      
            let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(item => item.id === id);

        // if item already exists (check)
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ 
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }

        //sAve in cart + message
        localStorage.setItem("cart", JSON.stringify(cart));

        alert(name + " added to cart!");

    });


});

