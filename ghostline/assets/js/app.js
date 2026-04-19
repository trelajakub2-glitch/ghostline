const cartKey = "ghostline-cart";

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
  } catch (error) {
    return [];
  }
};

const saveCart = (cart) => {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
  renderCart();
};

const updateCartCount = () => {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });
};

const addToCart = (item) => {
  const cart = getCart();
  const existing = cart.find((product) => product.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart(cart);
};

const removeFromCart = (id) => {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
};

const renderCart = () => {
  const cartWrap = document.querySelector("[data-cart-items]");
  const qtyNode = document.querySelector("[data-cart-qty]");
  const totalNode = document.querySelector("[data-cart-total]");

  if (!cartWrap) {
    return;
  }

  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qty = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (qtyNode) {
    qtyNode.textContent = qty;
  }

  if (totalNode) {
    totalNode.textContent = `${total} PLN`;
  }

  if (!cart.length) {
    cartWrap.innerHTML = '<p class="empty-cart">Koszyk jest pusty. Przejdz do produktow i dorzuc cos do zestawu GHOSTLINE.</p>';
    return;
  }

  cartWrap.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>Ilosc: ${item.quantity}</p>
      </div>
      <div>
        <strong>${item.price * item.quantity} PLN</strong>
        <button type="button" data-remove="${item.id}">Usun</button>
      </div>
    </article>
  `).join("");

  cartWrap.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => removeFromCart(button.dataset.remove));
  });
};

const initProducts = () => {
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart({
        id: button.dataset.id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
      });

      button.textContent = "Dodano";
      setTimeout(() => {
        button.textContent = "Dodaj";
      }, 1200);
    });
  });
};

const initFilters = () => {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".project-card");

  if (!buttons.length || !cards.length) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });
};

const initNav = () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
};

const initLogoFallback = () => {
  document.querySelectorAll(".brand-logo").forEach((logo) => {
    logo.addEventListener("error", () => {
      logo.style.display = "none";
    });
  });
};

const initForm = () => {
  const form = document.querySelector(".contact-form");

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Formularz to obecnie wersja pokazowa. Mozemy potem podpiac maila albo PHP.");
  });
};

const initClearCart = () => {
  const button = document.querySelector(".clear-cart");

  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    saveCart([]);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initProducts();
  initFilters();
  initNav();
  initLogoFallback();
  initForm();
  initClearCart();
  renderCart();
});
