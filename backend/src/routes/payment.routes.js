var express = require('express');
var router = express.Router();

const { criarPix } = require('../controllers/payment.controller');

router.post('/criar-pix', criarPix);

module.exports = router;