// SELECT ELEMENTS
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// UPDATE TOTAL FUNCTION
function updateTotal() {
  let sum = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let quantity = card.querySelector(".quantity").innerText;
    let price = card.querySelector(".unit-price").innerText;

    // Remove "$" and convert to number
    price = parseInt(price);

    sum += quantity * price;
  });

  total.innerText = sum + " $";
}

// ➕ INCREASE QUANTITY
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantity = btn.nextElementSibling;
    quantity.innerText++;

    updateTotal();
  });
});

// ➖ DECREASE QUANTITY
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantity = btn.previousElementSibling;

    if (quantity.innerText > 0) {
      quantity.innerText--;
    }

    updateTotal();
  });
});

// 🗑 DELETE PRODUCT
deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card-body"); // removes whole block
    card.remove();

    updateTotal();
  });
});

// ❤️ LIKE PRODUCT
likeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});

// INITIAL TOTAL
updateTotal();