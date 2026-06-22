let cart = JSON.parse(localStorage.getItem("cart")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];
let total = 0;

cart.forEach((item) => {
  total += item.price;
  addItem(item.name, item.price);
});

history.forEach((item) => {
  let li = document.createElement("li");
  li.innerHTML = item.name + " - ₹" + item.price;
  document.getElementById("history").appendChild(li);
});

document.getElementById("count").innerHTML = cart.length;
document.getElementById("total").innerHTML = total;

function login() {
  let name = document.getElementById("username").value;
  let role = document.getElementById("role").value;

  document.getElementById("welcome").innerHTML =
    "Welcome " + name + " (" + role + ")";
}

function addToCart(product, price) {
  cart.push({
    name: product,
    price: price,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  total += price;

  document.getElementById("count").innerHTML = cart.length;
  document.getElementById("total").innerHTML = total;

  addItem(product, price);
}

function addItem(product, price) {
  let li = document.createElement("li");

  li.innerHTML =
    product +
    " - ₹" +
    price +
    " <button onclick='removeItem(this," +
    price +
    ")'>Remove</button>";

  document.getElementById("cart").appendChild(li);
}

function removeItem(button, price) {
  button.parentElement.remove();

  total -= price;

  cart.pop();

  localStorage.setItem("cart", JSON.stringify(cart));

  document.getElementById("count").innerHTML = cart.length;
  document.getElementById("total").innerHTML = total;
}

function checkout() {
  if (cart.length == 0) {
    alert("Cart is empty!");
  } else {
    document.getElementById("status").innerHTML =
      "✅ Order Placed Successfully<br><br>🚚 Processing...<br><br>📦 Delivered";

    history = history.concat(cart);

    localStorage.setItem("history", JSON.stringify(history));

    location.reload();

    cart = [];
    localStorage.removeItem("cart");
  }
}

function searchProduct() {
  let input = document.getElementById("search").value.toLowerCase();

  let products = document.getElementsByClassName("product");

  for (let i = 0; i < products.length; i++) {
    let text = products[i].innerText.toLowerCase();

    if (text.includes(input)) {
      products[i].style.display = "block";
    } else {
      products[i].style.display = "none";
    }
  }
}

function darkMode() {
  document.body.classList.toggle("dark");
}
