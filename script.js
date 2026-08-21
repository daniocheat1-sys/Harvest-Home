// Harvest & Home — interactivity: nav toggle, scroll reveals, cart, newsletter signup
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  /* --- Mobile nav toggle --- */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* --- Scroll reveal animations --- */
  const revealEls = document.querySelectorAll('.reveal-scroll');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));

  /* --- Cart functionality --- */
  const cart = [];
  const cartDrawer = document.getElementById('cartDrawer');
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartCountEl = document.getElementById('cartCount');
  const cartFab = document.getElementById('cartFab');
  const cartClose = document.getElementById('cartClose');

  function renderCart() {
    cartItemsEl.querySelectorAll('.cart-item').forEach((el) => el.remove());
    if (cart.length === 0) {
      cartEmpty.style.display = 'block';
    } else {
      cartEmpty.style.display = 'none';
      cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
          <span>${item.name} — $${item.price.toFixed(2)}</span>
          <button type="button" class="cart-item-remove" data-index="${index}" aria-label="Remove ${item.name}">&times;</button>
        `;
        cartItemsEl.appendChild(li);
      });
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
    cartCountEl.textContent = String(cart.length);
  }

  document.querySelectorAll('.btn-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.product;
      const price = parseFloat(btn.dataset.price);
      cart.push({ name, price });
      renderCart();

      const original = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('added');
      }, 1200);

      cartDrawer.classList.add('is-open');
      cartDrawer.setAttribute('aria-hidden', 'false');
    });
  });

  cartItemsEl.addEventListener('click', (e) => {
    if (e.target.matches('.cart-item-remove')) {
      const index = Number(e.target.dataset.index);
      cart.splice(index, 1);
      renderCart();
    }
  });

  function openCart() {
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }
  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }
  cartFab.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Your box is empty — add some produce first!');
      return;
    }
    alert(`Thanks for your order! Your box of ${cart.length} item(s) is on its way to the farm stand checkout.`);
    cart.length = 0;
    renderCart();
    closeCart();
  });

  renderCart();

  /* --- Newsletter signup (Netlify Forms via AJAX) --- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterStatus = document.getElementById('newsletterStatus');

  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(newsletterForm);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      if (response.ok) {
        newsletterStatus.textContent = "You're in! Welcome to the harvest.";
        newsletterForm.reset();
      } else {
        newsletterStatus.textContent = 'Something went wrong — please try again.';
      }
    } catch (err) {
      newsletterStatus.textContent = 'Something went wrong — please try again.';
    }
  });
});
