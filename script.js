// Отображение имени и аватарки
const user = JSON.parse(localStorage.getItem('user') || 'null');
const userName = document.getElementById('userName');
const userAvatar = document.getElementById('userAvatar');
const addLink = document.getElementById('addLink');

if (user && userName && userAvatar) {
  userName.textContent = user.name;
  userAvatar.src = user.avatar || 'https://via.placeholder.com/40';
  if (user.role !== 'seller' && addLink) addLink.style.display = 'none';
}

// Поиск товаров
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      card.style.display = title.includes(query) ? 'block' : 'none';
    });
  });
}

// Отображение товаров на главной
const productList = document.getElementById('productList');
if (productList) {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.images[0]}" alt="Фото товара" />
      <h3>${product.title}</h3>
      <p>${product.price} сум</p>
    `;
    card.addEventListener('click', () => {
      localStorage.setItem('selectedProduct', JSON.stringify(product));
      window.location.href = 'product.html';
    });
    productList.appendChild(card);
  });
}

// Страница товара
const productDetails = document.getElementById('productDetails');
if (productDetails) {
  const product = JSON.parse(localStorage.getItem('selectedProduct') || 'null');
  if (!product) {
    productDetails.innerHTML = "<p>Товар не найден.</p>";
  } else {
    productDetails.innerHTML = `
      <h2>${product.title}</h2>
      ${product.images.map(src => `<img src="${src}" alt="Фото товара" />`).join('')}
      <p><strong>Цена:</strong> ${product.price} сум</p>
      <p><strong>Описание:</strong> ${product.description}</p>
      <p><strong>Продавец:</strong> ${product.seller}</p>
      <button onclick="alert('Вы купили товар!')">Купить</button>
    `;
  }
}