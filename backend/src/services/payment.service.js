const payment = require('../config/mercadopago');

async function createPixPayment({ total, description, customer }) {
  const body = {
    transaction_amount: total,
    description,
    payment_method_id: 'pix',
    payer: {
      email: customer.email,
      identification: {
        type: customer.identificationType,
        number: customer.number
      }
    }
  };

  const requestOptions = {
    idempotencyKey: Date.now().toString()
  };

  const result = await payment.create({ body, requestOptions });

  const data = result.point_of_interaction.transaction_data;

  return {
    qr_code: data.qr_code,
    qr_code_base64: data.qr_code_base64,
    ticket_url: data.ticket_url
  };
}

module.exports = {
  createPixPayment
};