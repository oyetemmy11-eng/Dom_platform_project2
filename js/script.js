document.addEventListener("DOMContentLoaded", function () {

  const totalSpan = document.querySelector(".total");

  // Update total price
  function updateTotal() {
    let total = 0;

    const products = document.querySelectorAll(".list-products > .card-body");

    products.forEach(product => {
      const price = parseInt(product.querySelector(".unit-price").innerText);
      const quantity = parseInt(product.querySelector(".quantity").innerText);
      total += price * quantity;
    });

    totalSpan.innerText = total + " $";
  }

  // DELETE item
  document.querySelectorAll(".fa-trash-alt").forEach(btn => {
    btn.addEventListener("click", function () {
      btn.closest(".list-products > .card-body").remove();
      updateTotal();
    });
  });

  // LIKE item
  document.querySelectorAll(".fa-heart").forEach(btn => {
    btn.addEventListener("click", function () {
      btn.classList.toggle("liked");
      btn.style.color = btn.classList.contains("liked") ? "red" : "black";
    });
  });

  // OPTIONAL (but required for total to change with quantity)
  document.querySelectorAll(".fa-plus-circle").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantity = btn.nextElementSibling;
      quantity.innerText = Number(quantity.innerText) + 1;
      updateTotal();
    });
  });

  document.querySelectorAll(".fa-minus-circle").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantity = btn.previousElementSibling;
      if (Number(quantity.innerText) > 0) {
        quantity.innerText = Number(quantity.innerText) - 1;
        updateTotal();
      }
    });
  });

});
