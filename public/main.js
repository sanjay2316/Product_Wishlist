async function loadWishlist() {
  try {
    const res = await fetch('/api/products');
    const data = await res.json();
    const tbody = document.querySelector('#wishlistTable tbody');
    tbody.innerHTML = '';
    data.forEach(p => {
      const row = `<tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td><a href="${p.link}" target="_blank">View</a></td>
      </tr>`;
      tbody.innerHTML += row;
    });
  } catch (err) {
    console.error('❌ Error loading wishlist:', err);
  }
}

document.getElementById('wishlistForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  const link = document.getElementById('link').value;

  try {
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price, link })
    });

    e.target.reset();
    loadWishlist();
  } catch (err) {
    console.error('❌ Error adding product:', err);
  }
});

loadWishlist();
