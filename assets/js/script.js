
// === Simple Cart ===
const products = [
  {id:'tagliatelle', name:'Tagliatelle', price:5.5},
  {id:'spaghetti', name:'Spaghetti', price:5.0},
  {id:'ravioli', name:'Ravioli', price:7.0}
];

const cart = {};

function setQty(id, qty){
  qty = Math.max(0, parseInt(qty || 0));
  cart[id] = qty;
  updateCartBar();
}

function cartTotals(){
  let items = 0, total = 0;
  for(const p of products){
    const q = cart[p.id] || 0;
    items += q;
    total += q * p.price;
  }
  return {items, total};
}

function updateCartBar(){
  const {items, total} = cartTotals();
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');
  countEl.textContent = items;
  totalEl.textContent = total.toFixed(2);
  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.disabled = items === 0;
}

function openCheckout(){
  // For a no-backend demo, we use mailto with cart details.
  const {items, total} = cartTotals();
  if(items === 0){ alert('Your cart is empty.'); return; }
  const lines = products.map(p => `${p.name}: ${cart[p.id]||0}`).join('%0D%0A');
  const subject = encodeURIComponent('Pasta order');
  const body = `Hello,%0D%0A%0D%0AI would like to order:%0D%0A${lines}%0D%0A%0D%0ATotal (estimate): £${total.toFixed(2)}%0D%0A%0D%0AName:%0D%0AAddress:%0D%0APhone:`;
  window.location.href = `mailto:orders@example.com?subject=${subject}&body=${body}`;
}

// Accessibility: focus styles for keyboard users
(function(){
  function handleFirstTab(e){
    if(e.key === 'Tab'){
      document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);
})();
