let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;

  updateCart();
}

function updateCart() {
  let list = document.getElementById("cartList");
  let totalDisplay = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.product + " - R" + item.price;
    list.appendChild(li);
  });

  totalDisplay.innerText = total;
}

function checkout() {
  let message = "Hello, I want to order:%0A";

  cart.forEach(item => {
    message += "- " + item.product + " (R" + item.price + ")%0A";
  });

  message += "%0ATotal: R" + total;

  let phone = "26656637211";

  window.open("https://wa.me/" + phone + "?text=" + message, "_blank");
}