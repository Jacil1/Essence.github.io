const products = [
  { name: 'AirPods Pro Max', price: 299, features: 'Cancelación de ruido • Hi-Fi', image: './images/audifono1.jpg' },
  { name: 'Sony WH-1000XM5', price: 349, features: 'ANC Premium • 30h batería', image: './images/audifono2.jpg' },
  { name: 'Bose QuietComfort', price: 279, features: 'Confort superior • ANC', image: './images/audifono3.jpg' },
  { name: 'Samsung Galaxy Buds', price: 149, features: 'TWS • Resistente al agua', image: './images/audifono1.jpg' },
  { name: 'Beats Studio Pro', price: 349, features: 'Audio espacial • USB-C', image: './images/audifono2.jpg' },
  { name: 'Apple Watch Series 9', price: 429, features: 'GPS • Fitness • Salud', image: './images/reloj1.jpg' },
  { name: 'Garmin Fenix 7', price: 599, features: 'Multideporte • GPS • 18 días', image: './images/reloj2.jpg' },
  { name: 'Samsung Galaxy Watch 6', price: 349, features: 'AMOLED • Fitness • LTE', image: './images/reloj1.jpg' },
  { name: 'Fitbit Versa 4', price: 199, features: 'Fitness • Sueño • 6+ días', image: './images/reloj2.jpg' }
];

const container = document.getElementById('products');

products.forEach(product => {
  container.innerHTML += `
    <div class="card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.features}</p>
      <p class="price">$${product.price}</p>
      <a class="buy" href="https://wa.me/1234567890" target="_blank">Comprar por WhatsApp</a>
    </div>
  `;
});
