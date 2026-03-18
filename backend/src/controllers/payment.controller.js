const { calculateTotal, buildDescription } = require('../services/product.service');
const { createPixPayment } = require('../services/payment.service');

async function criarPix(req, res) {
  try {
    const { customer, items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "carrinho vazio" });
    }

    if (!customer?.email) {
      return res.status(400).json({ error: "Email obrigatório" });
    }

    const total = calculateTotal(items);
    const description = buildDescription(items);

    const payment = await createPixPayment({
      total,
      description,
      customer
    });

    res.json({
      total,
      ...payment
    });

  } catch (error) {
    console.dir(error, { depth: null });
    res.status(500).json({
      erro: "erro ao processar pagamento",
      error
    });
  }
}

module.exports = {
  criarPix
};