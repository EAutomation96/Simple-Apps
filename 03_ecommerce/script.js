document.addEventListener("DOMContentLoaded", () => {
  const productList = document.querySelector("#product-list");
  const cartItems = document.querySelector("#cart-items");
  const emptyCart = document.querySelector("#empty-cart");
  const cartTotal = document.querySelector("#cart-total");
  const totalPrice = document.querySelector("#total-price");
  const checkoutBtn = document.querySelector("#checkout-btn");

  const products = [
    { id: 1, name: "product1", price: 30 },
    { id: 2, name: "product2", price: 40 },
    { id: 3, name: "product3", price: 50 },
  ];

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  renderCart();

  //************************************** Product render

  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
        <span >${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id=${product.id}>Add to cart</button>`;
    productList.appendChild(div);
  });

  //************************************** cart render

  function renderCart() {
    cartItems.innerHTML = "";
    let totalprice = 0;

    if (cart.length > 0) {
      emptyCart.classList.add("hidden");
      cartTotal.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalprice += item.price;
        const cartItem = document.createElement("div");
        const itemBtn = document.createElement("button");

        cartItem.classList.add("product");
        itemBtn.setAttribute("data-index", index);

        cartItem.innerText = `${item.name} - $${item.price.toFixed(2)}`;
        itemBtn.innerText = "Remove";

        cartItems.appendChild(cartItem);
        cartItem.appendChild(itemBtn);
      });
      totalPrice.innerText = `$${totalprice.toFixed(2)}`;
    } 
    else {
      emptyCart.classList.remove("hidden");
      cartTotal.classList.add("hidden");
      totalPrice.innerText = `$0.00`;
    }
  }

  //************************************** functions

  function addToCheckout(product) {
    cart.push(product);
    saveCart();
    renderCart();
  }

  function removeFromCheckout(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  //************************************** Event listeners

  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = parseInt(e.target.getAttribute("data-id"));
      console.log(id);
      const product = products.find((p) => p.id === id);
      if (product) addToCheckout(product); // avoid adding undifined product
    }
  });

  cartItems.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = parseInt(e.target.getAttribute("data-index"));
      console.log(id);
      removeFromCheckout(id);
    }
  });

  checkoutBtn.addEventListener("click", () => {
    cart.length = 0;
    saveCart();
    alert("Checked out");
    renderCart();
  });
});