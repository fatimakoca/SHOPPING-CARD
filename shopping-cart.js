// SELECT ELEMENTS
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// FUNCTION TO UPDATE TOTAL PRICE
function updateTotal() {
  let sum = 0;

  const products = document.querySelectorAll(".card");

  products.forEach(product => {
    const quantity = product.querySelector(".quantity").innerText;
    let price = product.querySelector(".unit-price").innerText;

    // remove $ and convert to number
    price = price.replace("$", "").trim();

    sum += Number(quantity) * Number(price);
  });

  total.innerText = sum + " $";
}

// ➕ INCREASE QUANTITY
plusBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling;
    quantitySpan.innerText++;
    updateTotal();
  });
});

// ➖ DECREASE QUANTITY
minusBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;

    if (quantitySpan.innerText > 0) {
      quantitySpan.innerText--;
      updateTotal();
    }
  });
});

// 🗑 DELETE PRODUCT
deleteBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    const cardBody = this.closest(".card-body");
    cardBody.remove();
    updateTotal();
  });
});

// ❤️ LIKE PRODUCT
likeBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
});

// INITIAL CALL
updateTotal();