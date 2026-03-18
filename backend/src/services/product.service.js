const products = require('../data/products.json');

function getProductById(id) {
  return products.find(p => p.id === id);
}

function calculateTotal(items) {
  let total = 0;

  for (const item of items) {
    const product = getProductById(item.id);

    if (!product) {
      throw new Error(`Produto com id ${item.id} não encontrado`);
    }

    total += product.price * item.quantity;
  }

  return total;
}

function buildDescription(items) {
  return items
    .map(item => {
      const product = getProductById(item.id);
      return `${product.name} x${item.quantity}`;
    })
    .join(', ');
}

module.exports = {
  calculateTotal,
  buildDescription
};