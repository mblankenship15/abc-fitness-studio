document.addEventListener("DOMContentLoaded", function () {

  // Subscribe (all pages)
  document.querySelectorAll(".subscribe-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      alert("Thank you for subscribing.");
    });
  });

  // Gallery cart (sessionStorage)
  var CART_KEY = "abc_cart_items";

  function getCart() {
    var raw = sessionStorage.getItem(CART_KEY);
    if (!raw) { return []; }
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) { return parsed; }
      return [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    sessionStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  function clearCart() {
    sessionStorage.removeItem(CART_KEY);
  }

  // Modal elements (gallery only)
  var cartModal = document.getElementById("cart-modal");
  var cartItemsContainer = document.getElementById("cart-items");
  var viewCartBtn = document.getElementById("view-cart-btn");
  var closeCartBtn = document.getElementById("close-cart-btn");

  function renderCartModal() {
    if (!cartItemsContainer) { return; }

    var items = getCart();

    if (items.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      return;
    }

    var list = document.createElement("ul");
    list.style.margin = "0";
    list.style.paddingLeft = "18px";

    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    cartItemsContainer.innerHTML = "";
    cartItemsContainer.appendChild(list);
  }

  function openCartModal() {
    if (!cartModal) { return; }
    renderCartModal();
    cartModal.classList.add("show");
    cartModal.setAttribute("aria-hidden", "false");
  }

  function closeCartModal() {
    if (!cartModal) { return; }
    cartModal.classList.remove("show");
    cartModal.setAttribute("aria-hidden", "true");
  }

  if (viewCartBtn) {
    viewCartBtn.addEventListener("click", function () {
      openCartModal();
    });
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", function () {
      closeCartModal();
    });
  }

  if (cartModal) {
    cartModal.addEventListener("click", function (e) {
      if (e.target === cartModal) {
        closeCartModal();
      }
    });
  }

  // Add to Cart buttons
  document.querySelectorAll(".add-to-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var itemName = btn.dataset.item ? btn.dataset.item : "Item";
      var items = getCart();
      items.push(itemName);
      saveCart(items);
      alert("Item added to the cart.");
    });
  });

  // Clear Cart button
  var clearCartBtn = document.getElementById("clear-cart-btn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {
      clearCart();
      alert("Cart cleared.");
      renderCartModal();
    });
  }

  // Process Order button
  var processOrderBtn = document.getElementById("process-order-btn");
  if (processOrderBtn) {
    processOrderBtn.addEventListener("click", function () {
      clearCart();
      alert("Thank you for your order.");
      renderCartModal();
    });
  }

  // Contact form (localStorage)
  var contactForm = document.getElementById("contact-form");

  function saveContactSubmission(data) {
    localStorage.setItem("abc_contact_submission", JSON.stringify(data));
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {

      if (!contactForm.checkValidity()) {
        e.preventDefault();
        contactForm.reportValidity();
        return;
      }

      e.preventDefault();

      var nameEl = document.getElementById("name");
      var emailEl = document.getElementById("email");
      var messageEl = document.getElementById("message");

      var name = nameEl ? nameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var message = messageEl ? messageEl.value.trim() : "";

      var submission = {
        name: name,
        email: email,
        message: message,
        submittedAt: new Date().toISOString()
      };

      saveContactSubmission(submission);

      alert("Thank you for your message.");
      contactForm.reset();
    });
  }

});